import axios from "axios";

const API = import.meta.env.VITE_API_URL;

export const getProperties = async (filters = {}) => {
  const { data } = await axios.get(API, { params: filters });
  return data; // <-- IMPORTANT
};
