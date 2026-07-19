import { asyncHandler } from "../utils/asyncHandler.js";
import {ApiError} from "../utils/ApIError.js"
import {User} from "../models/user.model.js"
import { upload } from "../middlewares/multer.middleware.js";
import uploadOnClaudinary from "../utils/claudinary.js";
import piResponse from "../utils/ApiResponse.js"
import ApiResponse from "../utils/ApiResponse.js";


const registerUser = asyncHandler(async(req,res)=>{
   /**
    * get the user from the frontend
    * check the password is correct between the password and reenter
    * chek the wheather the user already exists : username /gmail
    * is the all required infromation is complete 
    * store the data that has been entered
    * pop the alert that the register hasbeen successfulley 
    * redirect the page to the login page
    */

   /**
    * for the chai or code
    * 
    * get user details from the frontent
    * valination not empty 
    * check if the user already exists : user name , email
    * check for images , check for the avatar
    * upload tehm to the claudinary , avatar
    * create user object - create enter in the db 
    * remove passwoed and refresh token field from the response
    * check for user creation
    * return res
    */


   //get user details from the frontent
   const {fullName ,userName , email, password } =req.body;
   console.log("email",email, "fullName",fullName, " password",password,"userName",userName);


    //valination not empty 
   if(
      [fullName,email,userName,password].some((field)=>
      field?.trim() === "")
   ){
      throw new ApiError(400,"All  fileds are required!!")
   }

   //check if the user already exists : user name , email
   User.findOne({
      $or : [{ userName },{ email }]
   })
   if(existedUser){
      throw new ApiError(409,"User with email or username alreary exists")
   }

   //check for images , check for the avatar
   const avatarLocalPath = req.files?.avatar[0]?.path;
   const coverImageLocalPath = req.files?.coverImage[0]?.path;

   if(!avatarLocalPath){
      throw new ApiError(404,"avatar file is required");
   }

   // upload tehm to the claudinary , avatar

   const avatar = await uploadOnClaudinary(avatarLocalPath);
   const coverImage = await uploadOnClaudinary(coverImageLocalPath)

   if(!avatar){
      throw new ApiError(404,"error on uploading  on the claudinary");
   }


   //create user object - create enter in the db 
   const user = User.create({
      fullName,
      avatar : avatar.url,
      email,
      coverImage : coverImage.url || "",
      userName : userName.toLowerCase(),
      password,
   })
   //check for user creation
   const createdUser = User.findById(user._id).select(
      "-password -refreshToken"
   )
   
   if(!createdUser){
      throw ApiError(500,"error while registering the user")
   }
   //remove passwoed and refresh token field from the response

   //return res

   return res.status(201).json(
      new ApiResponse(200,createdUser ,"User registered sucessfulley")
   )

})

export { registerUser };