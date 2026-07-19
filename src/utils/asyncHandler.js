// const asyncHandler = ()=>{}

const asyncHandler = (fn) => async (req, res, next) => {
    Promise.resolve(fn(req, res, next))
        .catch((err) => next(err));
};

export { asyncHandler };


// const asyncHandler = (func)=>{()=>{}}
// const asyncHandler = (func)=>()=>{}


// const asyncHandler = (fn) => async(req,res,next)=>{
//     try{
//         await fn(req,res,nextf)
//     }
//     catch(err){
//         res.status(err.code || 500).json({
//             success : false,
//             message : err.message
//         });
//     }
// }