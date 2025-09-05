import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://GP:Baba02062003@cluster0.2h8yq.mongodb.net/?').then(() => {
    console.log("Database Connected");
}).catch((err) => {
    console.log(err);
})
}