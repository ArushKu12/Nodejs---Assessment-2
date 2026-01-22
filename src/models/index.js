import { Sequelize,DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";
import {User} from "./user.model.js"
import { Product } from "./product.model.js";
import { Order } from "./order.model.js";
import { Review } from "./review.model.js";
import { OrderProduct } from "./orderProduct.model.js";

const db = {}

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.User = User
db.Product = Product
db.Review = Review
db.Order = Order
db.OrderProduct = OrderProduct

// User ↔ Review
User.hasMany(Review, { foreignKey: "userId" });
Review.belongsTo(User, { foreignKey: "userId" });

// Product ↔ Review
Product.hasMany(Review, { foreignKey: "productId" });
Review.belongsTo(Product, { foreignKey: "productId" });

// User ↔ Order
User.hasMany(Order, { foreignKey: "userId" });
Order.belongsTo(User, { foreignKey: "userId" });

// Order ↔ Product (M:N)
Order.belongsToMany(Product, {
  through: OrderProduct,
  foreignKey: "orderId",
});

Product.belongsToMany(Order, {
  through: OrderProduct,
  foreignKey: "productId",
});

OrderProduct.belongsTo(Order , {foreignKey : 'orderId'})
OrderProduct.belongsTo(Product , {foreignKey : 'productId'})



export default db;