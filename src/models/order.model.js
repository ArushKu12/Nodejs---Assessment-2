import { sequelize } from "../config/db.js";
import { DataTypes } from "sequelize";

export const Order  = sequelize.define('Order', 
    {
        orderId : {
            type : DataTypes.UUID,
            defaultValue : DataTypes.UUIDV4,
            primaryKey : true
        },
        totalAmount : {
            type : DataTypes.DECIMAL(10,2),
            allowNull : false
        },
        status : {
            type : DataTypes.ENUM('pending','confirmed','delivered','cancelled'),
            defaultValue: 'pending'
        }
    },
    {
        tableName : "orders",
        timestamps : true
    }
)