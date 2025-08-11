const mongoose=require("mongoose")

const publisherSchema=new mongoose.Schema({
    name:{type:String,required:true,unique:true},
    location:String,
    yearEstablished:{type:Number,min:1950}
})
module.exports=mongoose.model("Publisher",publisherSchema)



// name: String, must be required and unique.
// location: String.
// yearEstablished: Number, must be a minimum of 1950.