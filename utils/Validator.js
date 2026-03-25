import * as z from "zod";
export const movieSchema=z.object({
  movieId:z.uuid(),
  rating:z.number().min(0, "Rating must be between 0 and 10").max(10).optional(),  
  status:z.enum(["PLANNED", "WATCHING", "COMPLETED", "DROPPED"], {
    error:()=>({
      message:"Status must be one of them: Planned, Watching, Completed, Dropped"
    })
  }),
  notes:z.string().optional(),
})

