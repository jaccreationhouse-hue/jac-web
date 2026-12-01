import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function resolveMediaUrl(url?: string): string {
  if (!url) return "";
  if (url.startsWith("/api/")) {
    const apiBase =
      import.meta.env.VITE_API_URL ||
      (import.meta.env.PROD ? "https://jac-web-back.onrender.com/api" : "/api");
    if (apiBase.startsWith("http")) {
      const origin = apiBase.replace(/\/api\/?$/, "");
      return `${origin}${url}`;
    }
  }
  return url;
}
