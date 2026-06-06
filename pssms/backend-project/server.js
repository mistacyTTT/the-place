import express from "express";
import cors from "cors";
import db from "./db.js";
import authRoutes from "./routes/authRoutes.js";
import carRoutes from "./routes/carRoutes.js";
import parkingSlotRoutes from "./routes/parkingSlotRoutes.js";
import parkingRecordRoutes from "./routes/parkingRecordRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";

const app = express();

app.use (cors());
app.use (express.json());

app.use("/auth", authRoutes);
app.use("/cars", carRoutes);
app.use("/parking-slots", parkingSlotRoutes);
app.use("/parking-records", parkingRecordRoutes);
app.use("/payments", paymentRoutes);

app.get("/", ( req, res ) => res.send("Server is running."));


app.listen(5000, () => console.log("Server is running on port 5000."));