require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");


connectDB();


const PORT = process.env.PORT || 1307;

app.listen(PORT, () => {
  console.log(`Server is running on Port ${PORT}`);
});
