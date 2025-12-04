import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://anooshfarhad:Anoosh123@newcluster.tki24l7.mongodb.net/solProDB').then(()=>console.log("DB is Successfully Connected"))
}