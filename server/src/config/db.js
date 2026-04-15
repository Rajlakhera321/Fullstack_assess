import mongoose from "mongoose";

export const connection = async () => {
    try {
        await mongoose.connect(process.env.DB_URL);
        console.log("DB connected successfully");
    } catch (error) {
        console.log(`Error while connection db ${error}`)
    }
}