import express from 'express';
import { addMovieToWatchlist, deletewatchMovieList, getWatchList, updateMovieToWatchList } from '../controller/MovieWatchList.js';
import {authMiddleware} from '../MiddleWare/AuthMiddleware.js'
import { validateMiddleware } from '../MiddleWare/ValidationMiddleware.js';
import { movieSchema } from '../utils/Validator.js';
const watchlistMovie_router = express.Router();
watchlistMovie_router.use(authMiddleware);
watchlistMovie_router.post("/addMovieToWatchlist",validateMiddleware(movieSchema),addMovieToWatchlist)
watchlistMovie_router.get("/getWatchList/:userId", getWatchList);
watchlistMovie_router.delete("/deletewatchMovieList/:watchlist_id", deletewatchMovieList);
watchlistMovie_router.put("/updateMovieToWatchList/:watchlist_id", updateMovieToWatchList);
export default watchlistMovie_router