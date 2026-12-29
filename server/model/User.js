import mongoose from "mongoose";
import bcryptjs from 'bcryptjs'



const userSchema = new  mongoose.Schema({
    name:{
        type:String,
        required : [true ,   'Please provide a name !'],
        trim : true,
        maxlength : [50 , "Name cannot be larger than 50 characters !"],
    },

    email:{
        type:String,
        required : [true ,   'Please provide a name !'],
        trim : true,
        unique:true,
        lowercase : true,
        match: [
             /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
             'Please provide a valid email'
            ]
    },

    password:{
        type:String,
        required : [true ,   'Please provide a name !'],
        minlength: [6  , 'Password must contain than 6 characters !'],
        select : false,
    } 
  },
    {
        timestamps:true
    },
 )



//  hash the pass before saving to DB
userSchema.pre('save' , async function (next) {
       if(!this.isModified('password')){
               return next();
       }

       const salt = await bcryptjs.getSalt(12);
       this.password = bcryptjs.hash(this.password , salt);
       next();
})


userSchema.method.matchPassword = async function (eneteredPassword) {
         return await bcryptjs.compare (eneteredPassword , this.password);
}



export default mongoose.model("User" , userSchema);