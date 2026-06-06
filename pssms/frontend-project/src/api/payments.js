import axiosClient from "./axiosClient.js";

export const getPayments = () => axiosClient.get("/payments");
export const getDailyReport = () => axiosClient.get("/payments/daily-report");