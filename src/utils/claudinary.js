import {v2 as cloudinary} from 'cloudinary'
import fs from 'fs'

cloudinary.config({
    cloud_name : process.env.CLOWDINARY_CLOUD_NAME,
    api_key : process.env.CLOWDINARY_API_KEY,
    api_secret : process.env.CLOWDINARY_API_SECRET
})

    
const uploadOnClaudinary = async (localFilePath) => {
    try {
        if(!localFilePath) return null
        
        //upload file to cloudinary
        const response = await cloudinary.uploader.upload(localFilePath, {
            resource_type : "auto"
        })

        //file uploaded successfully, remove file from local uploads folder
        console.log("File uploaded successfully to Cloudinary:", response.url);
        return response;
    } catch (error) {
        fs.unlinkSync(localFilePath)  //remove file from local uploads folder
        return null;
    }
}


export default uploadOnClaudinary;