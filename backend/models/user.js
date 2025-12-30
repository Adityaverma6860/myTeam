
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const User = sequelize.define('User', {
  name: { type: DataTypes.STRING, allowNull: false },
  dob: { type: DataTypes.DATEONLY, allowNull: true },     
  gender: { type: DataTypes.STRING, allowNull: true },
  // address: { type: DataTypes.TEXT, allowNull: true },
  address: {
  type: DataTypes.JSON, 
  allowNull: true,
},
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  secondemail: { type: DataTypes.STRING, allowNull:true, unique: true },
  occupation: { type: DataTypes.STRING, allowNull: true },
  password: { type: DataTypes.STRING, allowNull: false }      
}, {
  timestamps: true
});

module.exports = User;
