import express from "express";
import authMiddleware from "../Middleware/authMiddleware.js";

const router = express.Router();

router.post('/', authMiddleware, async (req, res) => {
    const userId = req.user.id;
    const { animeId } = req.body

    if(!animeId) {
        return res.status(400).json({message: "AnimeId required" });
    } 

    const user = await findUserById(userId);
    
    if (req.user.favorites.includes(animeId)){
        return res.status(409).json({message: "Already in favorites"})
    }

    req.user.favorites.push(animeId);
    await req.user.save()

    res.json({message: "favorites added"})
})

router.get("/", authMiddleware, async (req, res) => {
    const userId = req.user.id;
    const user = await findUserById(userId)

    res.json(user.favorites)
})

router.delete('/', authMiddleware, async (req, res) => {
    const animeId = Number(req.params.id);

    req.user.favorites = req.user.favorites.filter(id => id !== animeId);
    await req.user.save();

    res.json({message: "Removed from Favorites"})
})

export default router;