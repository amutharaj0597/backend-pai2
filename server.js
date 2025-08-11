const express= require("express")
const app=express()
const mongoose=require("mongoose")
app.use(express.json())
const publisher=require("./routes/publisherRoutes")
const game=require("./routes/gameRoutes")

app.use("/api/publisher",publisher)
app.use("/api/game",game)

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("conneted to db")
    app.listen(process.env.PORT,()=>console.log("Port running on 3000"))
})
.catch(err=>console.log("error in connection"))