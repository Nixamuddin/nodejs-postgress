import { success } from "zod";
import { prisma } from "../config/db.js";

export const getWatchList=async(req,res)=>{
 try{
    const {userId}=req.params;
    const watchlist=await prisma.watchlistItem.findMany({where:{userId:userId}});
    res.status(200).send({success:true, message:"Watchlist", watchlist})
 }
 catch(error){
     console.log(error)
     res.status(500).send({success:false, message:"Internal Server error", error})
 }   
}
export const addMovieToWatchlist=async(req,res)=>{
    try{
        const {userId, movieId, notes,rating, status }=req.body;
        const movie=await prisma.movie.findUnique({where:{id:movieId}});
        if(!movie){
            return res.tatus(400).send({success:false, message:"Movie not found"});
        }
        const existingMovie=await prisma.watchlistItem.findUnique({where:{userId_movieId:{userId, movieId}}});
        if(existingMovie){
            return res.status(400).send({success:false, message:"Movie already in watchlist"})
        }
     const watchlistItem=await prisma.watchlistItem.create({data:{userId:userId, movieId:movieId, status:status,rating:rating, notes:notes}});
     res.status(201).send({success:true, message:"Movie added to watchlist", watchlistItem})
    }
    catch(error){
        res.status(500).send({success:false, message:"Internal Server error", error:{error}})
        console.log(error)
    }
}

export const updateMovieToWatchList=async(req,res)=>{
 try{
    const {movieId,rating, status, notes}=req.body;
 const {watchlist_id}=req.params;
 const userId=req.user.id
 const watchlist=await prisma.watchlistItem.findUnique({where:{id:watchlist_id}})
 if(!watchlist){
    return res.status(400).send({success:false, message:"WatchList Not Found By This Id"})
}
if(watchlist.userId!==userId)
    {
        return res.status(400).send({success:false, message:"Unauthorized"})
    }
    
const updatedData=await prisma.watchlistItem.update({where:{id:watchlist_id}, data:{
    movieId,
    rating,
    status,
    notes
}})
res.status(200).send({success:true, message:"Updated Data ", updatedData})
 }
 catch(error){
    console.log(error)
    res.status(500).send({success:false, message:"Internal Server error", error})
 }   
}


export const deletewatchMovieList=async(req,res)=>{
    try{
        const {watchlist_id}=req.params;
        const watchlist=await prisma.watchlistItem.findUnique({where:{id:watchlist_id}});
        if(!watchlist){
            res.status(400).send({success:false, message:"WatchList Not Found By This Id"})
        }
        await prisma.watchlistItem.delete({where:{id:watchlist_id}});
        res.status(200).send({success:true, message:"Deleted Successfully"})
    }
    catch(error){
        console.log(error);
        res.status(500).send({success:false,message:"Internal server error "})
    }
}