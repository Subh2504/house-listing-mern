import axios from "axios";

const API = "http://localhost:5000/api/properties";

export const getProperties = async (filters = {}) => {
  const { data } = await axios.get(API, { params: filters });
  return data; // <-- IMPORTANT
};
