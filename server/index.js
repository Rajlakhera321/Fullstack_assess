import express from "express";
const app = express();
import {config} from "dotenv"
import route from "./src/routes/index.js";
import { connection } from "./src/config/db.js";
import cors from "cors"
config();

app.use(express.json());
app.use(cors())
connection()

app.use("/api", route);

const port = process.env.PORT;

app.listen(port, ()=> console.log(`Server is running on port ${port}`));