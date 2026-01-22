import {Sequelize , DataTypes} from 'sequelize'

export const sequelize = new Sequelize(
    "assessment_2",
    process.env.DATABASE_USERNAME,
    process.env.DATABASE_PASSWORD,
    {
        dialect:"mysql",
        host:'localhost'
    }
)

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected successfully");
  } catch (error) {
    console.error("❌ Database connection failed:", error);
    process.exit(1);
  }
};
