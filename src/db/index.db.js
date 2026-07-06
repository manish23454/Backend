import mongoose from "mongoose";

const mongooses_conetion = async () =>{
    try{
       const connection_database = await mongoose.connect(`${process.env.MONGOOSE_URI}/test`);
        console.log(`DATA BASE CONNECTED :${connection_database.connection.host}`)
    }
    catch(error){
        console.log(`THE CONNECTION ERROR${error.message}`);
        //process.exit(1)
    }
}
export default mongooses_conetion;