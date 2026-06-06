import mysql from "mysql2/promise";

const db = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: null,
    database: "pssms",
});

console.log("Database connected.");

export default db;