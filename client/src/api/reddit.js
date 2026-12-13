import axios from "axios";

const api = axios.create({ baseURL: "/api" });

export const fetchTrending = ({ limit = 25, category = null, sort = "trending" } = {}) => {
  const params = { limit, sort };
  if (category) params.category = category;
  return api.get("/trending", { params }).then((r) => r.data);
};

export const fetchCategories = () =>
  api.get("/categories").then((r) => r.data);
