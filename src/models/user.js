const {Datatypes } = require('sequelize');
const bcrypt = require('bcrypt');
const { sequelize }= reqiure('../config/db');

const User = sequelize.define('User', {
    id: {type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true},
    name:{type: DataTypes.STRING(60),allowNull: false, validate:{ len:[20,60]}},
    email:{ type: DataTypes.STRING(255), allowNull:false , unique:true, validate:{isEmail: true}},
    password_hash:{ type:Datatypes.STRING, allowNull:false},
    address: { type:Datatypes.STRING(400), allowNull:true},
    role :{type :Datatypes.ENUM('ADMIN','NORMAL','OWNER'), defaultValue: 'NORMAL'}
}, {

    tableName : 'Users',
    timestamps:true,
});

//helper: Setpassword

User.prototype.setPassword = async function (plain){
    const hash = await bcrypt.hash(plain,10);
    this.password_hash = hash;

};

User.prototype.validatePassword = async function (plain){
    return bcrypt.compare(plain,this.password_hash);

};

module.exports = User;


