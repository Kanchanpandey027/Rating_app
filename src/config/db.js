const { Sequelize } = require('sequelize');
require('dotenv').config();


const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) {
console.error('DATABASE_URL not set in .env');
process.exit(1);
}


const sequelize = new Sequelize(DATABASE_URL, {
dialect: 'postgres',
logging: false,
});


// export sequelize so models can attach
module.exports = { sequelize };