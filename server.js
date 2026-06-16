require("dotenv").config();
const app = require("./src/app");
const { connectDB } = require("./src/config/db");
const startServer = async () => {
  try {
    console.log("1. Starting server...");
    await connectDB();
    console.log("2. Database connected");
    app.listen(process.env.PORT, () => {
      console.log(`Server is running on Port :${process.env.PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
};
startServer();
