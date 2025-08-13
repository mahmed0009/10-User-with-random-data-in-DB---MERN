import mongoose from "mongoose";

let userModel = mongoose.Schema({
    name:String,
    salary:Number,
    language:String,
    city:String,
    isManager:{ type: Boolean }
})

export default mongoose.model('user',userModel)