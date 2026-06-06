import axiosClient from "./axiosClient.js";

export const register = (data)  => axiosClient.post("/auth/register", data);
export const login = (data) => axiosClient.post("/auth/login", data);