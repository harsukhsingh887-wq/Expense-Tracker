import mongoose from "mongoose";

export const connectDB = async()=>{
    await mongoose.connect("mongodb://singhharsukh921_db_user:Harsukh123@ac-ir4llac-shard-00-00.rgez0b6.mongodb.net:27017,ac-ir4llac-shard-00-01.rgez0b6.mongodb.net:27017,ac-ir4llac-shard-00-02.rgez0b6.mongodb.net:27017/?ssl=true&replicaSet=atlas-r6j2a0-shard-0&authSource=admin")
    .then(()=> console.log("DB Connected"))
}