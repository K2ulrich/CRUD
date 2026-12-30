import axios from "axios";

// URL de base de l'API JSON Server (voir consigne : port 3001)
export const API_URL = "http://localhost:3001/clients";

// Instance Axios réutilisable dans tous les composants
const api = axios.create({
  baseURL: API_URL,
});

export default api;
