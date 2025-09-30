import axios from "axios";

const axiosClient = axios.create({
    baseURL: "/",
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    }
})
axiosClient.interceptors.response.use((response) => {
  const cookies = document.cookie.split(";");

  const allowed = ["laravel_session", "XSRF-TOKEN"];
  cookies.forEach((cookie) => {
    const name = cookie.split("=")[0].trim();
    if (!allowed.includes(name)) {
      document.cookie = `${name}=; Max-Age=0; path=/;`;
    }
  });

  return response;
});
export default axiosClient;