import axiosClient from "./axiosClient.js";

export const addCar = (data) => axiosClient.post ("/cars", data);
export const getcars = () => axiosClient.get ("/cars");