import express from 'express'
import cors from 'cors'
import authRoutes from "./routes/auth.routes.js"
import adminRoutes from "./routes/admin.routes.js"
import productRoutes from "./routes/product.routes.js";
import reviewRoutes from "./routes/review.routes.js";
import orderRoutes from "./routes/order.routes.js";

const app = express()

app.use(express.json())
app.use(cors())

app.use("/api/v1/auth",authRoutes);
app.use("/api/v1", adminRoutes);
app.use("/api/v1", productRoutes);
app.use("/api/v1", reviewRoutes);
app.use("/api/v1", orderRoutes);

export default app