import React, { useContext, useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import ChatContentBodyIntro from './ChatContentBodyIntro';
import Message from './Message';
import SimpleBarReact from 'simplebar-react';
import ThreadInfo from './ThreadInfo';
import { ChatContext } from 'context/Context';

const ChatContentBody = ({ thread }) => {
  let lastDate = null;
  const messagesEndRef = useRef();
  const [messageContent, setMessageContent]=useState();

  const { getUser, messages, scrollToBottom, setScrollToBottom } =
    useContext(ChatContext);
  const user = getUser(thread);
  // const { content } = messages.find(({ id }) => id === thread.messagesId);

  const getconversation = async (clientId, name)=> { 
    if (clientId.trim() === "") {
        return Promise.reject(new Error("User input is empty"));
    }
    console.log(clientId, name, 'this is page from the content')
    const payload = {
        clientName: name,
        client_id: clientId
    };

    try {
        const response = await fetch('https://omniacore.azurewebsites.net/api/getconversation?code=HwAmlJuM9o0pizAGBtxsZGkpFYRNeZ_X8ibpwhFu75teAzFuBov7MQ==', {
            method: "POST",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        }); 

        if (!response.ok) throw new Error("HTTP error " + response.status);

        const data = await response.json();
        console.log("Response from the API:", data); // Log the parsed response data
        return data;

    } catch (error) {
        console.error('Sending message failed:', error);
        return Promise.reject(error);
    }
  }  

  // const content = getconversation(user?.clientId, user?.name);
  
  useEffect(()=>{
    // setMessageContent(getconversation(user?.clientId, user?.name))
    getconversation(user?.clientId, user?.name)
  },[])
  // console.log(content, 'this is content from content body ')

  useEffect(() => {
    if (scrollToBottom) {
      setTimeout(() => {
        messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
      }, 500);
      setScrollToBottom(false);
    }
  }, [scrollToBottom]);
  // console.log(content, "content humara body m  content content")
  return (
    <div className="chat-content-body" style={{ display: 'inherit' }}>
      <ThreadInfo thread={thread} isOpenThreadInfo={true} />
      <SimpleBarReact style={{ height: '100%' }}>
        <div className="chat-content-scroll-area">
          <ChatContentBodyIntro user={user} />
          {/* {content.map(({ message, clientId, time, senderUserId, status }, index) => (
            <div key={index}>
              {lastDate !== time.date && (
                <div className="text-center fs--2 text-500">{`${time.date}, ${time.hour}`}</div>
              )}
              {(() => {
                lastDate = time.date;
              })()}
              <Message
                message={message}
                clientId={clientId}
                senderUserId={senderUserId}
                time={time}
                status={status}
                isGroup={thread.type === 'group'}
              />
            </div>
          ))} */}
        </div>
        <div ref={messagesEndRef} />
      </SimpleBarReact>
    </div>
  );
};

ChatContentBody.propTypes = {
  thread: PropTypes.object.isRequired
};

export default ChatContentBody;
