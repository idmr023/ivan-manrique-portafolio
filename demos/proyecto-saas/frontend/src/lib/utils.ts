import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { isAxiosError } from "axios"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Mensaje de error de la API (`{ error }` en el body) o, si no hay, el fallback. */
export function apiErrorMessage(err: unknown, fallback: string): string {
  if (isAxiosError<{ error?: string }>(err) && err.response?.data?.error) {
    return err.response.data.error
  }
  return fallback
}
