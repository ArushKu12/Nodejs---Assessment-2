import { sequelize } from "../config/db.js";
import { DataTypes } from "sequelize";

export const Product = sequelize.define('Product', 
    {
        productId : {
            type : DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey : true
        },
        name : {
            type : DataTypes.STRING,
            allowNull : false
        },
        description : {
            type : DataTypes.STRING,

        },
        price : {
            type : DataTypes.INTEGER,
            allowNull : false
        },
        category : {
            type : DataTypes.STRING
        },
        stock : {
            type : DataTypes.INTEGER
        },
        rating : {
            type : DataTypes.DECIMAL(2 ,1),
            defaultValue : 0.0
        }
        
    },
    {
        tableName : "products",
        timestamps : true
    }
)