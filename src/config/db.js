import { Sequelize } from "sequelize";
import "dotenv/config";

// Usar process.env para que los datos sensibles no queden expuestos.
const database = process.env.DB_NAME || "postgres";
const username = process.env.DB_USER || "postgres.ysdrsbhiojkbjhnfqozy";
const password = process.env.DB_PASSWORD || "Stigandr9713";
const host = process.env.DB_HOST || "aws-0-us-west-2.pooler.supabase.com";
const port = process.env.DB_PORT || 5432;
const dialect = "postgres";

const sequelize = new Sequelize(database, username, password, {
    host,
    port,
    dialect,
    pool: {
        max: 10,
        min: 0,
        acquire: 30000,
        idle: 10000,
    },

    logging: process.env.NODE_ENV === 'production' ? false : console.log,
    
    // SSL condicionado para seguridad.
    dialectOptions: process.env.NODE_ENV === 'production' ? {
        ssl: {
            require: true,
            rejectUnauthorized: false
        }
    } : {}
});

export default sequelize;