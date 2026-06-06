import db from "../db.js";

export const addCar = async (req, res) => {
    try {
    const { plateNumber, driverName, phoneNumber } = req.body;
    await db.query("INSERT INTO cars (plateNumber, driverName, phoneNumber) VALUES(?,?,?)", [plateNumber, driverName, phoneNumber]);
    res.json({ message: "Car added successfully."});
    } catch (err) {
        res.status(500).json({ message: "Failed add car.", error: err.message});
    }
};

export const getCars = async (req, res) => {
    try {
    const [rows] = await db.query("SELECT * FROM cars");
    res.json(rows);
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch cars.", error: err.message});
    }
};