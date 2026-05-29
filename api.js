import axios from "axios";

const API_BASE_URL = "http://127.0.0.1:8000";

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Send document to backend for prediction
export const predictDocument = (file) => {
  const formData = new FormData();
  formData.append("file", file);

  return api.post("/predict/", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

// Get classification history from backend
export const getHistory = () => {
  return api.get("/history/");
};

// Upload document without prediction, optional
export const uploadDocument = (file) => {
  const formData = new FormData();
  formData.append("file", file);

  return api.post("/upload/", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export default api;