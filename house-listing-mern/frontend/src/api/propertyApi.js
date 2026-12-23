
import axios from "axios";

const API = `${import.meta.env.VITE_API_URL}/properties`;

// Get all properties with filters
export const getProperties = async (filters = {}) => {
  const { data } = await axios.get(API, {
    params: filters,
  });

  return data;
};

// Get properties owned by the authenticated user
export const getMyProperties = async (
  token,
  page = 1,
  limit = 12
) => {
  const { data } = await axios.get(`${API}/mine`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: {
      page,
      limit,
    },
  });

  return data;
};

// Create a property for the authenticated user
export const addProperty = async (propertyData, token) => {
  const { data } = await axios.post(API, propertyData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  return data;
};

// Get live property statistics
export const getPropertyStats = async () => {
  const { data } = await axios.get(`${API}/stats`);

  return data;
};
