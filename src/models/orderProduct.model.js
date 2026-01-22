import { sequelize } from "../config/db.js";
import { DataTypes } from "sequelize";

export const OrderProduct = sequelize.define("OrderProducts", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },

  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1,
  },

  priceAtPurchase: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
});
