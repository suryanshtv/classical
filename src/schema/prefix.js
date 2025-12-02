import mongoose from "mongoose";

const productSchema = mongoose.Schema({
    _id: {type: mongoose.Schema.Types.ObjectId, required: true},
    guildid: {type:String, required:true},
    prefix: {type:String, required:true, default: "-"}
});

export default mongoose.model("prefix", productSchema);
