const express=require("express")
const router=express.Router()

const Publisher=require("../models/publisherModel")

router.post("/",async(req,res)=>{
    try {
        const publisher=await Publisher.create(req.body)
    res.json(publisher)
    } catch (error) {
        res.json({msg:err})
    }
})

router.get("/",async(req,res)=>{
    try {
        const publisher=await Publisher.find()
    res.json(publisher)
    } catch (error) {
        res.json({msg:err})
    }
})
router.get("/:id",async(req,res)=>{
    try {
    const publisher=await Publisher.findById(req.params.id)
    if(!publisher)
    {
        res.json({msg:"user not found"})
    }
    res.json(publisher)
    } catch (error) {
        res.json({msg:err.message})
    }
})

router.put("/:id",async(req,res)=>{
    try {
    const publisher=await Publisher.findByIdAndUpdate(req.params.id,req.body)
    if(!publisher)
    {
        res.json({msg:"user not found"})
    }
    res.json(publisher)
    } catch (error) {
        res.json({msg:err.message})
    }
})

router.delete("/:id",async(req,res)=>{
    try {
        const publisher=await Publisher.findByIdAndDelete(req.params.id)
        if(!publisher)
        {
            res.json({msg:"user not found"})
        }
    } catch (error) {
        res.json({msg:err})
    }
})

module.exports=router
// POST /api/publishers: Creates a new game publisher.
// GET /api/publishers: Retrieves a list of all publishers.
// GET /api/publishers/:id: Retrieves a single publisher by their unique ID.
// PUT /api/publishers/:id: Updates an existing publisher.
// DELETE /api/publishers/:id: Deletes a publisher.