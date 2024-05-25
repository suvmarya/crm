import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import classNames from 'classnames';
import AppContext, { ChatContext } from 'context/Context';
import Picker from '@emoji-mart/react';
import PropTypes from 'prop-types';
import React, { useContext, useEffect, useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import TextareaAutosize from 'react-textarea-autosize';
import ChatSummaryModel from './ChatSummaryModel';

const formatDate = date => {
  const options = {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: 'numeric',
    minute: 'numeric'
  };

  const now = date
    .toLocaleString('en-US', options)
    .split(',')
    .map(item => item.trim());

  return {
    day: now[0],
    hour: now[3],
    date: now[1] + ', ' + now[2]
  };
};

const MessageTextArea = () => {
  const {
    messagesDispatch,
    messages,
    threadsDispatch,
    currentThread,
    setScrollToBottom,
    isOpenThreadInfo
  } = useContext(ChatContext);
  const [previewEmoji, setPreviewEmoji] = useState(false);
  const [message, setMessage] = useState('');
  const [modalShow, setModalShow] = useState(false);

  const {
    config: { isDark }
  } = useContext(AppContext);

  const addEmoji = e => {
    let emoji = e.native;
    setMessage(message + emoji);
    setPreviewEmoji(false);
  };
  
  const sendMessage= async (userInput, messages, clientId)=>{

    // console.log(userInput, messages, clientId, 'ye wala data bhj re ')
    if (userInput.trim() === "") return;
    const payload = {
        clientId,
        chatHistory: messages,
        message: userInput
    };

    // console.log(payload, 'ye h humara payload fuck')

    try {
        const response = await fetch('https://omniaai.azurewebsites.net/api/broker', {
            method: "POST",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!response.ok) throw new Error("HTTP error " + response.status);

        // if(response.ok){  

        //   const date = new Date();
        //   let newMessage = {
        //     senderUserId: 3,
        //     clientId,
        //     message: `${userInput.replace(/(?:\r\n|\r|\n)/g, '<br>')}`,
        //     status: 'delivered',
        //     time: formatDate(date)
        //   };

        //   messagesDispatch({
        //     type: 'EDIT',
        //     payload: {
        //       id: currentThread.messagesId,
        //       clientId,
        //       content: [...messages, newMessage]
        //     },
        //     id: currentThread.messagesId
        //   });
    
        //   threadsDispatch({
        //     type: 'EDIT',
        //     payload: currentThread,
        //     id: currentThread.id,
        //     isUpdatedStart: true
        //   });
        // }
        setMessage('');
        setScrollToBottom(true);

        console.log("Message sent to broker successfully");
    } catch (e) {
        console.error('Sending message failed:', e);
        throw e;
    }
}

  const handleSubmit = async (e) => {
    e.preventDefault();
    const date = new Date();
    let newMessage = {
      senderUserId: 3,
      message: `${message.replace(/(?:\r\n|\r|\n)/g, '<br>')}`,
      status: 'delivered',
      time: formatDate(date)
    };

    const { content } = messages.find(
      ({ id }) => id === currentThread.messagesId
    );

    // console.log(content, 'this is the message content from message text input tag ', currentThread, "new message",newMessage )

    await sendMessage(message, content, currentThread?.clientId)
    
    if (message) {
      messagesDispatch({
        type: 'EDIT',
        payload: {
          id: currentThread.messagesId,
          content: [...content, newMessage]
        },
        id: currentThread.messagesId
      });

      threadsDispatch({
        type: 'EDIT',
        payload: currentThread,
        id: currentThread.id,
        isUpdatedStart: true
      });
    }
    setMessage('');
    setScrollToBottom(true);
  };

  useEffect(() => {
    if (isOpenThreadInfo) {
      setPreviewEmoji(false);
    }
  }, [isOpenThreadInfo]);

  return (
    <Form className="chat-editor-area" onSubmit={handleSubmit}>
      <TextareaAutosize
        minRows={1}
        maxRows={6}
        value={message}
        placeholder="Type your message"
        onChange={({ target }) => setMessage(target.value)}
        className="form-control outline-none resize-none rounded-0 border-0 emojiarea-editor"
      />
      {/* 
      <Form.Group
        controlId="chatFileUpload"
        onClick={() => setChatModel(!chatModel)}
      > */}
      <Form.Label
        className="chat-file-upload cursor-pointer"
        onClick={() => setModalShow(true)}
      >
        <FontAwesomeIcon icon="paperclip" />
      </Form.Label>
      {/* <Form.Control type="file" className="d-none" /> */}
      {/* </Form.Group> */}
      {modalShow && <ChatSummaryModel modalShow={modalShow} setModalShow={setModalShow} />}
      <Button
        variant="link"
        className="emoji-icon "
        onClick={() => setPreviewEmoji(!previewEmoji)}
      >
        <FontAwesomeIcon
          icon={['far', 'laugh-beam']}
          onClick={() => setPreviewEmoji(!previewEmoji)}
        />
      </Button>

      {previewEmoji && (
        <div className="chat-emoji-picker" dir="ltr">
          <Picker
            set="google"
            onEmojiSelect={addEmoji}
            theme={isDark ? 'dark' : 'light'}
            previewPosition="none"
            skinTonePosition="none"
          />
        </div>
      )}

      <Button
        variant="send"
        size="sm"
        className={classNames('shadow-none', {
          'text-primary': message.length > 0
        })}
        type="submit"
      >
        Send
      </Button>
    </Form>
  );
};

MessageTextArea.propTypes = {
  thread: PropTypes.object
};

export default MessageTextArea;
