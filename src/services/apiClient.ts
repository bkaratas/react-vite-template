import axios, { AxiosError } from "axios";
import type { AxiosInstance } from "axios";


/**
 * Axios instance → Tüm API çağrılarında kullanılacak ortak client
 */
const apiClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  withCredentials: true, // Cookie tabanlı auth için
  timeout: 10000,        // 10 saniye timeout
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

/**
 * Request Interceptor
 * → Her isteğe otomatik Authorization token ekler
 */
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response Interceptor
 * → Başarılı cevapları direkt döner
 * → Hataları yakalar ve merkezi yönetim sağlar
 */
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response) {
      const status = error.response.status;

      // Yetkisiz → logout veya yönlendirme yapılabilir
      if (status === 401) {
        console.warn("Unauthorized request, redirecting to login...");
        // örn: window.location.href = "/login";
      }

      // Sunucu hatası
      if (status >= 500) {
        console.error("Server error:", error.message);
      }
    } else if (error.request) {
      // Sunucuya hiç ulaşılamadı
      console.error("Network error: No response received");
    } else {
      // Axios iç hatası
      console.error("Axios error:", error.message);
    }

    return Promise.reject(error);
  }
);

export default apiClient;
