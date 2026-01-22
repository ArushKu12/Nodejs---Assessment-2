import { sequelize } from "../config/db.js";
import { DataTypes } from "sequelize";

export const Review = sequelize.define('Review', 
    {
        reviewId : {
            type : DataTypes.UUID,
            defaultValue : DataTypes.UUIDV4,
            primaryKey : true
        },
        rating : {
            type : DataTypes.INTEGER,
            allowNull : false,
            validate : {min : 1 , max : 5}

        },
        comment : {
            type : DataTypes.TEXT
        }
    },
    {
        tableName : "reviews",
        timestamps : true
    }
)