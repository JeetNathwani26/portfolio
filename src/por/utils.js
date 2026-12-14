/**
 * Utility functions for portfolio actions.
 */

export const isMobileDevice = () => {
  if (typeof window === "undefined") return false;
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
};

export const CHAT_API_URL = (
  import.meta.env.VITE_CHAT_API_URL || "https://portfolio-chatbot-2-6nem.onrender.com"
).replace(/\/$/, "");

/**
 * Sends a silent "hi" message to the Render-hosted chat API to wake/keep it warm.
 */
export const pingChatApi = async () => {
  if (!CHAT_API_URL) return;
  try {
    await fetch(`${CHAT_API_URL}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: [{ role: "user", text: "hi" }] }),
    });
  } catch {
    // Silently ignore keep-alive errors (e.g., cold start or offline)
  }
};

export const getEmailLink = (email = "jeetnathwani660@gmail.com") => {
  return isMobileDevice()
    ? `mailto:${email}`
    : `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;
};
