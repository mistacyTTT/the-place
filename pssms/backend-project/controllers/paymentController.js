import db from "../db.js";

export const getPayments = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM payments");
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch payments.", error: err.message});
    }
};

export const getDailyReport = async (req,res) => {
    try {
        const [rows] = await db.query(`
            SELECT c.plateNumber, pr.entryTime, pr.exitTime, pr.duration, p.amountPaid
            FROM payments p
            JOIN parking_records pr ON p.parkingRecordId = pr.id
            JOIN cars c ON pr.plateNumber = c.plateNumber
            WHERE DATE(p.paymentDate) = CURDATE()
            `)
            res.json(rows);
    } catch (err) {
        res.status(500).json({ message: "Failed to generate report", error: err.message});
    }
};