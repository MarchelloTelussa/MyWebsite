const express = require("express");
const session = require("express-session");
const { Pool } = require("pg");

const app = express();

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "manual_monitoring",
    password: "admin123",
    port: 5432
});