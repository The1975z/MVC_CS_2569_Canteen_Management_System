import mysql from 'mysql2/promise';

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'canteen_management',
    port: 3306,
    waitForConnections: true,
    connectionLimit: 10
});

export async function getConnection() {
    return await pool.getConnection();
}

export default pool;
