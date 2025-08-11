const express=require("express")
const router=express.Router()
const Game=require("../models/gameModel")

router.post("/",async(req,res)=>{
    try {
        const game=await Game(req.body)
        await game.save()
        res.json(game)
    } catch (error) {
        res.json({msg:"error"})
    }
})
router.get("/",async(req,res)=>{
    try {
        const game=await Game.find()
        res.json(game)
    } catch (error) {
        res.json({msg:"error"})
    }
})

router.get("/game/:id",async(req,res)=>{
    try {
        const game=await Game.findById(req.params.id)
        res.json(game)
    } catch (error) {
        res.json({msg:"error"})
    }
})

router.post("/game/:id",async(req,res)=>{
    try {
        const game=await Game.findByIdAndDelete(req.params.id)
    } catch (error) {
        res.json({msg:"error"})
    }
})

// POST /api/games: Creates a new game. The request body must include the ID of an existing publisher.
// GET /api/games: Retrieves a list of all games. In the response, the publisher field for each game should be populated with its name and location.
// GET /api/games/:id: Retrieves a single game by its ID, with its publisher details populated.
// PUT /api/games/:id: Updates a game's details.
// DELETE /api/games/:id: Deletes a game.