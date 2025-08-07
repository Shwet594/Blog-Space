import mongoose from "mongoose";
import { config } from "dotenv";

config();
mongoose.connect(process.env.MONGODB_URI);
const userSchema = mongoose.Schema({
    username:String,
    name:String,
    email:String,
    age:Number,
    password:String,
    posts:[{
      type:mongoose.Schema.Types.ObjectId,ref:"post"
    }]

});
export const userModel = mongoose.model('user', userSchema);