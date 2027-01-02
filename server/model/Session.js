import mongoose from 'mongoose';



const sessionSchemna=new mongoose.Schema({
     
     roomId:{
        type:string,
        required:true,
        unique:true,
        trim:true,
        index:true,
     },
     host:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true,
     },
     hostName:{
        type:String,
        required:true,
        trim:true,
     },
     status:{
        type:String,
        enum:['active','ended'],
        default:'active',
     },
     participants:[{
        userId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'User',
            required:true,
            },
            userName:{
                type:String,
                required:true,
            },
            joinedAt:{
                type:Date,
                default:Date.now,
            }
       }],

       startedAt:{
        type:Date,
        default:Date.now,
       },
       endedAt:{
        type:Date,
        default:Date.now,
       }    ,
       timestamp:true,

  }
)


     sessionSchemna.statics.generateRoomId = function() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let roomId='';
        for(let i=0;i<12;i++){
            roomId+=chars.charAt(Math.floor(Math.random()*chars.length));
        }
        return roomId;
     }



     sessionSchemna.statics.roomIdExists = async function(roomId) {
        const existingSession = await this.findOne({ roomId });
        return !!existingSession;
      }


    export default mongoose.model('Session',sessionSchemna);  

