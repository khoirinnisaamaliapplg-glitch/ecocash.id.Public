import i18n from "./i18n";

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_API_URL_LOCAL ||
  import.meta.env.VITE_API_URL ||
  "https://api.ecocash.id/api/v1";

export function getCurrentLang() {
  return (i18n.resolvedLanguage || i18n.language || "id")
    .split("-")[0]
    .toLowerCase();
}

export function resolveLocalizedItem(item, lang = getCurrentLang()) {
  if (!item || typeof item !== "object") return item;
  const translations = item.translations;
  if (!translations || typeof translations !== "object") return item;
  const localized = translations[lang];
  if (!localized || typeof localized !== "object") return item;
  const merged = { ...item };
  for (const [key, value] of Object.entries(localized)) {
    if (value !== null && value !== undefined && String(value).trim() !== "") {
      merged[key] = value;
    }
  }
  return merged;
}

export function resolveLocalizedList(items, lang = getCurrentLang()) {
  if (!Array.isArray(items)) return [];
  return items.map((item) => resolveLocalizedItem(item, lang));
}

export async function apiRequest(endpoint, options = {}) {
  const currentLang = getCurrentLang();
  const cleanEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  const separator = cleanEndpoint.includes("?") ? "&" : "?";
  const urlWithLang = cleanEndpoint.includes("lang=")
    ? `${API_BASE_URL}${cleanEndpoint}`
    : `${API_BASE_URL}${cleanEndpoint}${separator}lang=${currentLang}`;
  const isFormData = typeof FormData !== "undefined" && options.body instanceof FormData;
  const headers = {
    Accept: "application/json",
    "Accept-Language": currentLang,
    ...(isFormData ? {} : { "Content-Type": "application/json" }),
    ...options.headers,
  };
  const response = await fetch(urlWithLang, { ...options, headers });
  let result = null;
  try { result = await response.json(); } catch { result = null; }
  if (!response.ok) {
    const err = new Error(result?.message || `HTTP Error ${response.status}`);
    err.status = response.status;
    err.data = result;
    throw err;
  }
  return result;
}
