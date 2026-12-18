const mongoose= require("mongoose");

const blackListTokenSchema=new mongoose.Schema({
    token:{
        type:String,
        requires:[true,"token is to be required to add in blacklist"]
    }
},{timestamps:true})
const tokenBlackListModel=mongoose.model("blacklistTokens",blackListTokenSchema);
module.exports=tokenBlackListModel;