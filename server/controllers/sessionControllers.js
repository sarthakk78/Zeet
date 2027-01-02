import Session from '../models/Session.js';
import User from '../models/user.js';



        export const listSession = async (req, res , next) => {
            try{
                    const userId = req.user.userId;
                    const {status} = req.query;

                    const statusFilter = status && status !=='all' ? { status } : {};


                    const session = await Session.find({
                        $and:[
                            statusFilter,
                            {
                                $or:[
                                    {host:userId},
                                    {'participants.userId':userId}
                                ]
                            }
                        ]
                    }).sort({createdAt:-1});

                    const result = session.map(s => ({
                        id:s._id,
                        roomId:s.roomId,
                        hostName:s.hostName,
                        status:s.status,            
                        participantsCount:s.participants.length || 0,
                        startedAt:s.startedAt,
                        endedAt:s.endedAt,
                        isHost:s.host.toString() === userId.toString(),
                    }))
                    res.json({
                        success:true,
                        data:{session:result},
                    })

            }
            catch(err){
                next(err);
            }
        };





        export const createSession = async (req, res , next) => {
            try{
                const userId = req.user.userId;
                const user = await User.findById(userId);
                if(!user){
                    return res.status(404).json({
                        success:false,
                        error:'User not found',
                    })
                }



                // Generate a unique roomId
                let roomId;
                let attempts = 0;
                const maxAttempts = 10;
                
                do {
                    roomId = Session.generateRoomId();
                    const exists = await Session.roomIdExists(roomId);
                    if(!exists) break;
                    attempts++;
                }while(attempts < maxAttempts);

                if(attempts >= maxAttempts){
                    return res.status(500).json({
                        success:false,
                        error:'Failed to generate unique roomId',
                    })
                }
                 

                const session = await Session.create({
                    roomId,
                    host:userId,
                    hostName:user.name,
                    participants:[{
                        userId:userId,
                        userName:user.name,
                    }]

                })
                  
                res.status(201).json({
                    success:true,
                    data:{
                        session:{
                            id:session._id,
                            roomId:session.roomId,
                            hostName:session.hostName,
                            status:session.status,
                            participantsCount:session.participants.length || 0,
                            startedAt:session.startedAt,
                            endedAt:session.endedAt,
                            participants:session.participants,
                        }
                    }
                })
                
            }catch(err){
                next(err);
            }
     };


         export const joinSession = async (req, res , next) => {
                try{
                    const {roomId} = req.body;
                    const userId = req.user.userId;


                    if(!roomId){
                        return res.status(400).json({
                            success:false,
                            error:'roomId is required',
                        })
                    }

                    const session = await Session.findOne({roomId}); 
                    if(!session){
                        return res.status(404).json({
                            success:false,
                            error:'Session not found',
                        })
                    }

                    if(session.status !== 'active'){
                        return res.status(400).json({
                            success:false,
                            error:'This session has ended',
                        })
                    }



                    // check if user is already a participant
                    const aldreadyJoined  = session.participants.some(p => p.userId.toString() === userId.toString()); 


                    if(aldreadyJoined){
                        return res.json({
                            success:true,
                            data:{
                                 session:{
                                    id:session._id,
                                    roomId:session.roomId,
                                    hostName:session.hostName,
                                    status:session.status,
                                    participantsCount:session.participants.length || 0,
                                    isHost:session.host.toString() === userId.toString(),
                                    participants:session.participants,
                                 }
                            }
                        })
                    }
                    else{
                        const user = await User.findById(userId);
                        if(!user){
                            return res.status(404).json({
                                success:false,
                                error:'User not found',
                            })  
                        }
                    }
                   session.participants.push({
                    userId:userId,
                    userName:user.name,
                   })

                   await session.save();
                   res.json({
                      success:true,
                            data:{
                                 session:{
                                    id:session._id,
                                    roomId:session.roomId,
                                    hostName:session.hostName,
                                    status:session.status,
                                    participantsCount:session.participants.length || 0,
                                    isHost:session.host.toString() === userId.toString(),
                                    participants:session.participants,
                                 }
                            }
                })

                }catch(err){
                    next(err);
                }
         }
        


         export const getSession = async (req, res , next) => {
            try{
                const {roomId} = req.params;
                const userId = req.user.userId; 

                const session = await Session.findOne({roomId});
                if(!session){
                    return res.status(404).json({
                        success:false,
                        error:'Session not found',
                    })
                }
                const isParticipant  = session.participants.some(p => p.userId.toString() === userId.toString());

                    res.json({
                      success:true,
                            data:{
                                 session:{
                                    id:session._id,
                                    roomId:session.roomId,
                                    hostName:session.hostName,
                                    status:session.status,
                                    participantsCount:session.participants.length || 0,
                                    isHost:session.host.toString() === userId.toString(),
                                    isParticipant:isParticipant,
                                    participants:session.participants,
                                 }
                            }
                })
                


            }catch(err){
                next(err);
            }
}





    export const endSession = async (req, res , next) => {
        try{
            const {roomId} = req.params;
            const userId = req.user.userId; 
        }
    }