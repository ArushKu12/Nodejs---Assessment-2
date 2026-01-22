import "./src/config/env.js"
import app from "./src/app.js"
import { connectDB, sequelize } from "./src/config/db.js"


const PORT = process.env.PORT || 5000

const startServer = async () => {
    await connectDB();
    await sequelize.sync();

    app.listen(PORT , () => {
        console.log(`Server has started running on PORT ${PORT}`)
    })
}

startServer();