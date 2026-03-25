
export const validateMiddleware=(schema)=>{
    return(req,res,next)=>{
        const results=schema.safeParse(req.body);
        if(!results.success){
            const formated=results.error.format();
            const flaterror=Object.values(formated).flatMap((err) => err?._errors || []);
            return res.status(400).send({success:false, message:flaterror});
        }
        next();
    }
}