// const { Sequelize } = require("sequelize");
// require("dotenv").config();

// // Sequelize instance
// const sequelize = new Sequelize(
//   process.env.DB_NAME,   // Database name
//   process.env.DB_USER,   // Database username
//   process.env.DB_PASS,   // Database password
//   {
//     host: process.env.DB_HOST || 'localhost',
//     dialect: "postgres",
//     logging: false,      // Set true for SQL query logs
//   }
// );

// // Async function to connect DB

// const connectDB = async () => {
//   try {
//     await sequelize.authenticate();
//     console.log(" PostgreSQL connected with Sequelize");
//   } catch (error) {
//     console.error(" Sequelize connection failed:", error);
//     process.exit(1); 
//   }
// };

// module.exports = { sequelize, connectDB };




const { Sequelize } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST || "localhost",
    port: process.env.DB_PORT,
    dialect: "postgres",
    logging: false,
  }
);

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log(" PostgreSQL connected with Sequelize");
  } catch (error) {
    console.error("Sequelize connection failed:", error);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };
