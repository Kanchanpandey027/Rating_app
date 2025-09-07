const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const User = require('./user');
const Store = require('./Store');


const Rating = sequelize.define('Rating', {
id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
value: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1, max: 5 } }
}, {
tableName: 'ratings',
timestamps: true,
});


Rating.belongsTo(User, { foreignKey: 'user_id' });
Rating.belongsTo(Store, { foreignKey: 'store_id' });
User.hasMany(Rating, { foreignKey: 'user_id' });
Store.hasMany(Rating, { foreignKey: 'store_id' });


// unique constraint via sequelize after model defined
(async () => {
try {
await sequelize.query(`ALTER TABLE IF EXISTS "ratings" ADD CONSTRAINT unique_user_store UNIQUE (user_id, store_id);`);
} catch (e) {
// ignore on first run
}
})();


module.exports = Rating;