import type { AxiosError } from "axios";

export interface AppError {
  message: string;       // Kullanıcıya gösterilecek mesaj
  status?: number;       // HTTP status code
  details?: string;      // Debug için ekstra bilgi
}

/**
 * API’den dönen standart error response tipi
 * → örn: { message: "Invalid credentials" }
 */
interface ApiErrorResponse {
  message?: string;
}

/**
 * Global HTTP Error Handler
 * → AxiosError veya bilinmeyen errorları normalize eder
 */
export function handleHttpError(error: unknown): AppError {
  if (isAxiosError<ApiErrorResponse>(error)) {
    const status = error.response?.status;
    const apiMessage = error.response?.data?.message;

    switch (status) {
      case 400:
        return { message: "Geçersiz istek.", status };
      case 401:
        return { message: "Oturumunuzun süresi doldu. Lütfen tekrar giriş yapın.", status };
      case 403:
        return { message: "Bu işlemi yapmaya yetkiniz yok.", status };
      case 404:
        return { message: "Aradığınız veri bulunamadı.", status };
      case 500:
        return { message: "Sunucu hatası. Lütfen daha sonra tekrar deneyin.", status };
      default:
        return {
          message: apiMessage || "Bilinmeyen bir hata oluştu.",
          status,
          details: error.message,
        };
    }
  }

  if (error instanceof Error) {
    return { message: error.message, details: "Genel JS hatası" };
  }

  return { message: "Beklenmeyen bir hata oluştu." };
}

/**
 * AxiosError olup olmadığını kontrol eden type guard
 */
function isAxiosError<T = any>(error: any): error is AxiosError<T> {
  return error?.isAxiosError === true;
}
