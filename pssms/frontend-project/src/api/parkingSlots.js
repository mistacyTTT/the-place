import axiosClient from "./axiosClient.js";

export const addSlot = (data) => axiosClient.post("/parking-slots", data);
export const getSlots = () => axiosClient.get("/parking-slots")