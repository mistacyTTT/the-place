import db from "../db.js";

export const addSlot = async (req, res) => {
    try {
        const {slotNumber, slotStatus } = req.body;
        await db.query(" INSERT INTO parking_slots (slotNumber, slotStatus ) VALUES (?, ?)", [slotNumber, slotStatus]);
        res.json({ message: "Parking slot added successfully."});
    } catch (err) {
        res.status(500).json({ message: "Failed to add slot.", error: err.message});
    }
};

export const getSlots = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM parking_slots");
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch slots", error: err.message});
    }
};