import axiosClient from "./axiosClient.js";

export const carEntry = (data) => axiosClient.post("/parking-records", data);
export const carExit = (id) => axiosClient.put(`/parking-records/${id}`);
export const getRecords = () => axiosClient.get("/parking-records");
export const deleteRecord = (id) => axiosClient.delete(`/parkind-records/${id}`);