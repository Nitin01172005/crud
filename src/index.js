import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";
import userRoutes from "./routes/userRoutes.js"
import errorHandling from "./middleware/errorHandler.js";
import createUserTable from "./data/createUseTable.js";
dotenv.config();

const app = express();
const port = process.env.PORT || 3001;


app.use(express.json());
app.use(cors());

//routes 

app.use("/api", userRoutes);
//middleware
app.use(errorHandling);

//create table before starting serevr

createUserTable();


//testing connection
app.get("/", async (req, res) => {
  const result = await pool.query("SELECT current_database()");
  res.send(`the databse name is ${result.rows[0].current_database}`)
});



app.listen(port, () => {
  console.log(`port is running at ${port}`);
});

