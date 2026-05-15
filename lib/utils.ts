import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatUploadType(type: string) {
  return type.charAt(0).toUpperCase() + type.slice(1);
}
