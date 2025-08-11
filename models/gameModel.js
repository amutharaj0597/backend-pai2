const mongoose=require("mongoose")

const gameSchema=new mongoose.Schema({
    title:{type:String,required:true},
    genre:{type:String,
        enum:["RPG","Action","Adventure","Strategy","Sports"]
    },
    releaseDate:Date,
    publisher:{
        type:mongoose.Schema.Types.ObjectId,
        ref:Publisher,
        required:true
    }
})

module.exports=mongoose.model("Game",gameSchema)


// title: String, must be required.
// genre: String, must be one of the following values: 'RPG', 'Action', 'Adventure', 'Strategy', or 'Sports'. Use a Mongoose enum for this validation.
// releaseDate: Date.
// publisher: This is the most important field. It must be a mongoose.Schema.Types.ObjectId that creates a reference to the Publisher model. It is a required field.