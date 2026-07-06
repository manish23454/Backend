import { app } from "./app.js"
import mongooses_conetion from "./db/index.db.js"

import dotenv from "dotenv"
dotenv.config({path:'./.env'})
const port = process.env.PORT || 8080;
mongooses_conetion()
.then(()=>{
    app.listen(port,()=>{
        console.log(`the app is listening at port ${port}`)
    })
})
.catch((err)=>{
    console.log("the data base connection err",err.message)
})

