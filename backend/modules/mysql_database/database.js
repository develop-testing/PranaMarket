const mysql = require('mysql2/promise');

let connection = null;

async function get_connection() {
    if (!connection) {
        connection = await mysql.createConnection({
            host: '127.0.0.1',
            port: 3306,
            user: 'root',
            password: 'root',
            database: 'onlinestore',
        });
    }
    return connection;
}

module.exports = { get_connection };