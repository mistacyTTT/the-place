import db from "../db.js";
import bcrypt from "bcrypt";

export const register = async (req, res) => {
    try {
    const { username, password } = req.body;
    const hashed = bcrypt.hashSync(password, 10);

    await db.query("INSERT INTO users (username, password) VALUES (?, ?)", [username, hashed]);
    res.json({ message: "User registered successfully." });
    } catch (err) {
        res.status(500).json({ message: "Registration failed.", error: err.message});
    }
};  

export const login = async (req, res) => {
    try {
    const { username, password } = req.body;

    const [rows] = await db.query("SELECT * FROM users WHERE username = ?", [username]);
    if (rows.length === 0) return res.status(401).json({ message: "User not found." });

    const validPassword = bcrypt.compareSync(password, rows[0].password);
    if (!validPassword) return res.status(401).json({ message: "Invalid password." });

    res.json({ message: "Login successful.", user: rows[0] });
    } catch (err) {
        res.status(500).json({ message: "Login failed.", error: err.message});
    }
};