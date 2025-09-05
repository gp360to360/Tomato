import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import foodRouter from "./routes/foodRoute.js";
import bodyParser from "body-parser";
import userRouter from "./routes/userRoute.js";
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";
import 'dotenv/config'


const app = express();
const port = 4000;

connectDB()

// API EDNPOINT

app.use(express.json());
app.use(cors())

app.use("/api/food",foodRouter)
app.use("/images",express.static('uploads'))
app.use("/api/user",userRouter)
app.use("/api/cart",cartRouter)
app.use("/api/order",orderRouter)


// app.use(express.json());
// app.use(app.router);

app.get("/",(req,res)=>{
    res.send("API Working")
});

app.listen(port, () => {
    console.log(`Server Started http://localhost:${port}`);
})

// mongodb+srv://gyanendraprajapati:Baba2003@cluster0.ry6ga.mongodb.net/?