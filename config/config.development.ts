import { Dialect } from 'sequelize/types';
import 'dotenv/config'; 

export const config = {
    database: {
      dialect: 'postgres' as Dialect,
        host: process.env.DB_HOST,
        port: +process.env.DB_PORT,
        username: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        logging: false
    },
    jwtPrivateKey: 'jwtPrivateKey',
};
