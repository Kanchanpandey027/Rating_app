const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const User = require('./user');


const Store = sequelize.define('Store', {
id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
name: { type: DataTypes.STRING, allowNull: false },
email: { type: DataTypes.STRING, allowNull: true, validate: { isEmail: true } },
address: { type: DataTypes.STRING(400), allowNull: true },
}, {
tableName: 'stores',
timestamps: true,
});


Store.belongsTo(User, { as: 'owner', foreignKey: 'owner_user_id' });
User.hasMany(Store, { foreignKey: 'owner_user_id' });


module.exports = Store;