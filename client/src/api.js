import axios from "axios";

const API = axios.create({
  baseURL: process.env.BACKEND_URL || "http://localhost:5000/api",
  withCredentials: true,
  timeout: 10000,
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const url = error?.config?.url;

    if (status === 401 && !url.includes("/login")) {
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

const handleSuccess = (response) => ({
  success: true,
  data: response.data?.data || response.data || [],
  message: response.data?.message || "Success",
});

const handleError = (error) => {
  let message = "Something went wrong";

  if (error.response) {
    message = error.response.data?.message || `Error ${error.response.status}`;
  } else if (error.request) {
    message = "Server not responding";
  } else {
    message = error.message;
  }

  return { success: false, data: [], message };
};

export const getMe = async () => {
  try {
    const res = await API.get("/auth/me");
    return { success: true, data: res.data };
  } catch (err) {
    return { success: false };
  }
};

export const registerUser = async (payload) => {
  try {
    const res = await API.post("/auth/register", payload);
    return handleSuccess(res);
  } catch (error) {
    return handleError(error);
  }
};

export const loginUser = async (payload) => {
  try {
    const res = await API.post("/auth/login", payload);
    return handleSuccess(res);
  } catch (error) {
    return handleError(error);
  }
};

export const logoutUser = async () => {
  try {
    const res = await API.post("/auth/logout");
    return handleSuccess(res);
  } catch (error) {
    return handleError(error);
  }
};

export const getDistricts = async () => {
  try {
    const res = await API.get("/location/districts");
    return handleSuccess(res);
  } catch (error) {
    return handleError(error);
  }
};

export const getMandalsByDistrict = async (districtId) => {
  try {
    const res = await API.get(`/location/mandals?districtId=${districtId}`);
    return handleSuccess(res);
  } catch (error) {
    return handleError(error);
  }
};

export const getVillagesByMandal = async (mandalId) => {
  try {
    const res = await API.get(`/location/villages?mandalId=${mandalId}`);
    return handleSuccess(res);
  } catch (error) {
    return handleError(error);
  }
};

export const getSchoolsByMandal = async (mandalId) => {
  try {
    const res = await API.get(`/location/schools?mandalId=${mandalId}`);
    return handleSuccess(res);
  } catch (error) {
    return handleError(error);
  }
};

export const fetchDocuments = async (url = "/documents") => {
  try {
    const res = await API.get(url);
    return handleSuccess(res);
  } catch (error) {
    return handleError(error);
  }
};


export const getDocumentById = async (id) => {
  try {
    const res = await API.get(`/documents/${id}`);
    return handleSuccess(res);
  } catch (error) {
    return handleError(error);
  }
};

export const downloadDocument = async (id, filename) => {
  try {
    const res = await API.get(`/documents/${id}/download`, { responseType: "blob" });
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", filename || "document");
    document.body.appendChild(link);
    link.click();
    link.remove();
    return { success: true };
  } catch (error) {
    return handleError(error);
  }
};

export const uploadDocument = async (formData) => {
  try {
    const res = await API.post("/documents", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return handleSuccess(res);
  } catch (error) {
    return handleError(error);
  }
};

export const deleteDocument = async (id) => {
  try {
    const res = await API.delete(`/documents/${id}`);
    return handleSuccess(res);
  } catch (error) {
    return handleError(error);
  }
};

export const approveDocument = async (id, comment) => {
  try {
    const res = await API.patch(`/documents/${id}/approve`, { comment });
    return handleSuccess(res);
  } catch (error) {
    return handleError(error);
  }
};

export const rejectDocument = async (id, reason) => {
  try {
    const res = await API.patch(`/documents/${id}/reject`, { reason });
    return handleSuccess(res);
  } catch (error) {
    return handleError(error);
  }
};

// ===== DOCUMENT LIST APIS =====

export const getPendingDocuments = async () => {
  try {
    const res = await API.get("/documents/pending");
    return handleSuccess(res);
  } catch (error) {
    return handleError(error);
  }
};

export const getApprovedDocuments = async () => {
  try {
    const res = await API.get("/documents/approved");
    return handleSuccess(res);
  } catch (error) {
    return handleError(error);
  }
};

export const getRejectedDocuments = async () => {
  try {
    const res = await API.get("/documents/rejected");
    return handleSuccess(res);
  } catch (error) {
    return handleError(error);
  }
};

export const getDashboardStats = async () => {
  try {
    const res = await API.get("/documents/stats");
    return handleSuccess(res);
  } catch (error) {
    return handleError(error);
  }
};

export default API;
