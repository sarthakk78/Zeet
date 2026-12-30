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
        required : [true ,   'Please provide a email !'],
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
userSchema.pre('save' , async function () {
       if(!this.isModified('password')){
               return ;
       }

       const salt = await bcryptjs.genSalt(12);
       this.password =await bcryptjs.hash(this.password , salt);
      
})


userSchema.methods.matchPassword = async function (eneteredPassword) {
         return await bcryptjs.compare (eneteredPassword , this.password);
}



export default mongoose.model("User" , userSchema);