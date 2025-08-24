const {Conversation }= require("../models/conversationModel.js");
const { Message } = require("../models/messageModel.js");
const { getReceiverSocketId, io } = require("../socket/socket");

const sendMessage = async(req,res) =>{
    try{

        const senderId=req.user.userId;
        const receiverId=req.params.id;
        const {message}=req.body;
        console.log("senderId:", senderId);
        console.log("receiverId:", receiverId);
        console.log("message:", message);
        let gotConversation = await Conversation.findOne({
            participants:{$all:[senderId,receiverId]},

        });
        if(!gotConversation){
            gotConversation = await Conversation.create({
                participants:[senderId,receiverId],
                messages:[]
            });
        }
    
    
        const newMessage = await Message.create({
            senderId,
            receiverId,
            message

        });
        if(newMessage){
            gotConversation.messages.push(newMessage._id);
        };
        await gotConversation.save();

         
      
        const receiverSocketId = getReceiverSocketId(receiverId);
        if(receiverSocketId){
            io.to(receiverSocketId).emit("newMessage", newMessage);
        }
        return res.status(201).json({
            newMessage
        })

    }catch(error){
        console.log(error);
        return res.status(500).json({ message: "Internal Server Error" });
  
    }
};
const getMessage = async (req,res)=>{
    try {
        const receiverId = req.params.id;
        const senderId=req.user.userId;
        const conversation = await Conversation.findOne({
            participants:{$all: [senderId,receiverId]}

        }).populate("messages");
        return res.status(200).json(conversation?.messages);
        console.log(conversation);
    }catch(error){
        console.log(error);
    }
};

module.exports = {sendMessage,getMessage};