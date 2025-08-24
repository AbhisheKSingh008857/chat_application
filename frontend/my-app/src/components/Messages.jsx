import React from 'react'
import Message from './Message'
import useGetMessages from '../hooks/useGetMessages';
import { useSelector } from "react-redux";
import useGetRealTimeMessage from '../hooks/useGetRealTimeMessage';

const Messages = () => {
    useGetMessages();
    useGetRealTimeMessage();
    const { messages } = useSelector(store => store.message);
    return (
        <div className='px-4 flex-1 overflow-auto'>
            {
                 messages && messages
                    .filter((message) => message && message._id) // ensure valid messages only
                    .map((message) => (
                       <Message key={message._id} message={message} />
             
                    
                    ))
            }

        </div>


    


    )
    useEffect(() => {
        const handleReceiveMessage = (newMessage) => {
        dispatch(addMessage(newMessage)); // ✅ Push new message to Redux
    };

    socket.on("receiveMessage", handleReceiveMessage);

    return () => {
        socket.off("receiveMessage", handleReceiveMessage);
    };
}, [dispatch]);

}

export default Messages