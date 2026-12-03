  // Loads the values in .env into process.env.
// This has to run before dbConfig is built, so it goes at the very top.
require("dotenv").config();

const dbConfig = {
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: parseInt(process.env.DB_PORT) || 1433,
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

module.exports = dbConfig;