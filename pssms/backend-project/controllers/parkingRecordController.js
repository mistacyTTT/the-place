import db from "../db.js";

export const carEntry = async (req, res) => {
    try {
        const { plateNumber, slotNumber } = req.body;
        const entryTime = new Date();

        await db.query(" INSERT INTO parking_records (plateNumber, slotNumber, entryTime) VALUES(?, ?, ?)", [plateNumber, slotNumber, entryTime]);
        await db.query(" UPDATE parking_slots SET slotStatus = 'Occupied' WHERE slotNumber = ?", [slotNumber]);

        res.json({ message: "Car entry recorded." });
    } catch (err) {
        res.status(500).json({ message: "Failed to record entry.", error: err.message});
    }
};

export const carExit = async (req, res) => {
    try {
        const { id } = req.params;
        const exitTime = new Date();

        const [rows] = await db.query(" SELECT * FROM parking_records WHERE id = ?", [id]);
        if (rows.length === 0) return res.status(404).json({ message: "Record not found." });

        const entryTime = new Date(rows[0].entryTime);
        const durationMs = exitTime - entryTime;
        const duration = Math.ceil(durationMs / (1000 * 60 * 60));
        const amountPaid = duration * 500;

        await db.query(" UPDATE parking_records SET exitTime = ?, duration = ? WHERE id = ?", [exitTime, duration, id]);
        await db.query(" UPDATE parking_slots SET slotStatus = 'available' WHERE slotNumber = ?", [rows[0].slotNumber])
        await db.query(" INSERT INTO payments (parkingRecordId, amountPaid, paymentDate) VALUES(?, ?, ?)", [id, amountPaid, exitTime]);

        res.json({ message: "Car exit recorded.", duration, amountPaid });
    } catch (err) {
        res.status(500).json({ message: "Failed to record exit.", error: err.message });
    }
};

export const getRecords = async (req, res) => {
    try {
        const [rows] = await db.query(" SELECT * FROM parking_records");
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch records.", error: err.message });
    }
};

export const deleteRecord = async (req, res) => {
    try {
        const { id } = req.params;
        await db.query(" DELETE FROM parking_records WHERE id = ?", [id]);
        res.json({ message: "Record deleted."});
    } catch (err) {
        res.status(500).json({ message: "Failed to delete record.", error: err.message});
    }
};