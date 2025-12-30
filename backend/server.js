// const express = require('express');
// const cors = require('cors');
// require('dotenv').config();

// const { connectDB, sequelize } = require('./config/db'); // Sequelize config
// // const userRoutes = require('./src/routes/routes/user');              // User CRUD routes

// const app = express();

// // Middleware
// app.use(cors());             // Allow cross-origin requests
// app.use(express.json());     // Parse JSON body



// // Routes
// // app.use('/api/users', userRoutes);

// // Connect to DB and start server

// const PORT = process.env.PORT || 5000;

// const startServer = async () => {
//   try {
//     await connectDB(); 
//     await sequelize.sync({ alter: true }); 
//     app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
//   } catch (err) {
//     console.error("Server failed to start:", err);
//   }
// };

// startServer();


// const express = require('express');
// const cors = require('cors');
// require('dotenv').config();

// const { connectDB, sequelize } = require('./config/db');
// const userRoutes = require('./routes/user'); 

// const app = express();

// app.use(cors());
// app.use(express.json());

// const PORT = process.env.PORT || 5000;

// app.use('/users', userRoutes);

// const startServer = async () => {
//   try {
//     await connectDB(); 
//     await sequelize.sync({ alter: true }); 
//     app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
//   } catch (err) {
//     console.error(" Server failed to start:", err);
//   }
// };

// startServer();

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { connectDB, sequelize } = require('./config/db');
const userRoutes = require('./routes/user'); 

const app = express();

/* ===============================
   CORS CONFIG
================================ */
app.use(
  cors({
    origin: "http://localhost:3000", // frontend URL
    credentials: true,              // cookies / auth headers allow
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

const PORT = process.env.PORT || 5000;

app.use('/users', userRoutes);

const startServer = async () => {
  try {
    await connectDB(); 
    await sequelize.sync({ alter: true }); 
    app.listen(PORT, () =>
      console.log(` Server running on port ${PORT}`)
    );
  } catch (err) {
    console.error(" Server failed to start:", err);
  }
};

startServer();
