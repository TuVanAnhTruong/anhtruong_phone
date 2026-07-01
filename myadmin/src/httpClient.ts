import { fetchUtils } from "react-admin";

const httpClient = (url: string, options: any = {}) => {
  if (!options.headers) {
    options.headers = new Headers({ Accept: "application/json" });
  }

  const token = localStorage.getItem("token");
  if (token) {
    options.headers.set("Authorization", `Bearer ${token}`);
  }

  // ⚙️ Nếu body là FormData → KHÔNG set Content-Type
  if (!(options.body instanceof FormData)) {
    options.headers.set("Content-Type", "application/json");
  }

  return fetchUtils.fetchJson(url, options);
};

export default httpClient;
