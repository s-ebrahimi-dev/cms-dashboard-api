
import { generateWithGoogle } from "./ai/providers/google.js";
import { generateWithGroq } from "./ai/providers/groq.js";

const providers = {
  google: generateWithGoogle,
  groq: generateWithGroq,
};

// استخراج وضعیت خطا، حتی اگر داخل RetryError قرار گرفته باشد
function getErrorDetails(error, visited = new Set()) {
  if (!error || typeof error !== "object" || visited.has(error)) {
    return {};
  }

  visited.add(error);

  const statusCode = Number(
    error.statusCode ??
    error.status ??
    error.response?.status
  );

  if (error.isRetryable === true) {
    return { retryable: true, statusCode };
  }

  if (Number.isFinite(statusCode)) {
    return { retryable: false, statusCode };
  }

  // بررسی خطاهای داخلی
  const nestedErrors = [
    error.lastError,
    error.cause,
    ...(Array.isArray(error.errors) ? error.errors : []),
  ];

  for (const nestedError of nestedErrors) {
    const details = getErrorDetails(nestedError, visited);

    if (details.retryable || details.statusCode) {
      return details;
    }
  }

  return {};
}

// تشخیص خطاهای موقت
function isTemporaryError(error) {
  const details = getErrorDetails(error);

  if (details.retryable === true) {
    return true;
  }

  const statusCode = details.statusCode;

  return (
    statusCode === 408 ||
    statusCode === 425 ||
    statusCode === 429 ||
    (statusCode >= 500 && statusCode <= 599)
  );
}

export async function askAI(message) {
  const primaryProvider =
    process.env.AI_PRIMARY_PROVIDER || "google";

  const fallbackProvider =
    process.env.AI_FALLBACK_PROVIDER || "groq";

  const primary = providers[primaryProvider];
  const fallback = providers[fallbackProvider];

  if (!primary) {
    throw new Error(
      `Unknown primary AI provider: ${primaryProvider}`
    );
  }

  try {
    console.log(`Using AI provider: ${primaryProvider}`);

    return await primary(message);

  } catch (error) {
    console.error(
      `Primary provider (${primaryProvider}) failed:`,
      error
    );

    // اگر خطا موقت نباشد، Provider دوم اجرا نمی‌شود
    if (!isTemporaryError(error)) {
      throw error;
    }

    // جلوگیری از اجرای دوباره همان Provider
    if (!fallback || primaryProvider === fallbackProvider) {
      throw error;
    }

    console.log(
      `Switching to fallback provider: ${fallbackProvider}`
    );

    return await fallback(message);
  }
}
