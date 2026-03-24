import { COOKIE_NAMES, TIMEOUT } from '@/constants';
import axios from 'axios';
import Cookies from 'js-cookie';

function setupClientApi() {
  const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080',
    timeout: TIMEOUT,
    headers: {
      Accept: '*/*', // Pode manter o Accept, mas remova o Content-Type fixo
    },
  });

  // 🔧 Interceptador para ajustar o Content-Type automaticamente
  api.interceptors.request.use((config) => {
    // Se for um FormData, deixa o Axios definir o Content-Type correto
    if (config.data instanceof FormData) {
      delete config.headers['Content-Type'];
    } else {
      // Caso contrário, usa JSON normalmente
      config.headers['Content-Type'] = 'application/json';
    }

    // 🔐 Adiciona o token JWT no header Authorization se existir
    const token = Cookies.get(COOKIE_NAMES.AUTH_TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  });

    function handleLogout() {
        Cookies.remove(COOKIE_NAMES.AUTH_TOKEN);
        Cookies.remove(COOKIE_NAMES.SESSION_TOKEN)
        window.location.href = '/sign-in?logout=true';
    }

    function isTokenExpired(token?: string): boolean {
        if (!token) return true;
        try {
            const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
            const exp = payload.exp;
            if (!exp) return true;
            return Date.now() / 1000 >= exp;
        } catch {
            return true;
        }
    }

    api.interceptors.request.use((config) => {
        // verifica exp do token antes de enviar
        const token = Cookies.get(COOKIE_NAMES.AUTH_TOKEN);
        if (token && isTokenExpired(token)) {
            handleLogout();
            // cancela a request
            return Promise.reject(new axios.Cancel('Token expirado'));
        }

        if (config.data instanceof FormData) {
            delete config.headers['Content-Type'];
        } else {
            config.headers['Content-Type'] = 'application/json';
        }

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    });

    api.interceptors.response.use(
        (response) => response,
        (error) => {
            const status = error?.response?.status;
            // evita logout em requests já canceladas
            if (status === 401 || status === 403) {
                handleLogout();
            }
            return Promise.reject(error);
        }
    );

    return api;
}

export const api = setupClientApi();
