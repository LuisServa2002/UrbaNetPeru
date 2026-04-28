import { getToken } from './storage';

export const API_BASE =
  import.meta.env.VITE_API_URL?.trim() || 'http://localhost:5001/api';

const parseJsonResponse = async (response) => {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Error en la solicitud');
  }

  return data;
};

export const registerUser = async (payload) => {
  const response = await fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  return parseJsonResponse(response);
};

export const loginUser = async (payload) => {
  const response = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  return parseJsonResponse(response);
};

export const createReport = async (reportData) => {
  const token = getToken();
  const response = await fetch(`${API_BASE}/reports`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(reportData)
  });

  return parseJsonResponse(response);
};

export const getUserReports = async () => {
  const token = getToken();
  const response = await fetch(`${API_BASE}/reports/user`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });

  return parseJsonResponse(response);
};

export const getAllReports = async (filters = {}) => {
  const token = getToken();
  const queryParams = new URLSearchParams();

  if (filters.status) queryParams.append('status', filters.status);
  if (filters.category) queryParams.append('category', filters.category);
  if (filters.priority) queryParams.append('priority', filters.priority);

  const response = await fetch(`${API_BASE}/reports?${queryParams}`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });

  return parseJsonResponse(response);
};

export const updateReport = async (reportId, updateData) => {
  const token = getToken();
  const response = await fetch(`${API_BASE}/reports/${reportId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(updateData)
  });

  return parseJsonResponse(response);
};

export const deleteReport = async (reportId) => {
  const token = getToken();
  const response = await fetch(`${API_BASE}/reports/${reportId}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });

  return parseJsonResponse(response);
};
