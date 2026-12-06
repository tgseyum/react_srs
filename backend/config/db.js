import mysql from "mysql2/promise";
import "dotenv/config";
import MySQLStoreFactory from "express-mysql-session";
import session from "express-session";

//express and msysql , thunderclient
export const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// export default pool;

const MySQLStore = MySQLStoreFactory(session);

//react and express
const sessionStore = new MySQLStore({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    createDatabaseTable: true
});

export default sessionStore