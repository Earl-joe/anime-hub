import express from "express";
import path from "path";
import axios from "axios";
import { fileURLToPath } from 'url';
import cors from "cors";
import authRoutes from "./Routes/authRoutes.js";
import favoritesRoutes from "./Routes/favoritesRoutes.js"

const app = express();

app.use(cors());



app.use(express.json());

app.use('/', authRoutes)
app.use('/api/favorites', favoritesRoutes)

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);



app.use(express.static(path.join(__dirname, "../frontend")));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
})

app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/login.html"));
})

app.get('/signup', (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/signup.html"));
})


app.get('/api/trending', async (req, res) => {
    try {
        const response = await axios.get("https://api.jikan.moe/v4/top/anime?filter=bypopularity&limit=10");
        res.json(response.data.data);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to fetch trending anime" });
    }
})

app.get('/api/airing', async (req, res) => {
    try {
        const response = await axios.get("https://api.jikan.moe/v4/seasons/now");
        res.json(response.data.data);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to fetch airing anime" });
    }
})

app.get('/api/genre/:id', async (req, res) => {
    try {
        const genreId = req.params.id;
        const response = await axios.get(`https://api.jikan.moe/v4/anime?genres=${genreId}`)

        res.json(response.data.data);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to fetch genre" });
    }
})

app.get('/api/anime/:id', async (req, res) => {
    try {
        const animeId = req.params.id;
        const response = await axios.get(`https://api.jikan.moe/v4/anime/${animeId}`);
        res.json(response.data.data);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch anime details" });
    }
})

app.get('/search', async (req, res) => {
    const q = req.query.q;

    if (!q || q.trim() === "") {
        return res.json({ data: [] });
    }

    try {
        const response = await axios.get(`https://api.jikan.moe/v4/anime`, {
            params: { q, limit: 8 }
        })

        res.json(response.data);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to fetch search results" });
    }
})




const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});