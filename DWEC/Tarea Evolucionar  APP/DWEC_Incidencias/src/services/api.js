export const api = window.axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json'
  }
});


// Interceptor de petición: inyecta Authorization: Bearer <token>
api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('jwt_token') || localStorage.getItem('jwt_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor de respuesta: captura 401 Unauthorized, limpia token y redirige
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      sessionStorage.removeItem('jwt_token');
      localStorage.removeItem('jwt_token');
      window.location.href = './login.html';
    }
    return Promise.reject(error);
  }
);
