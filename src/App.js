import React from 'react';
import { BrowserRouter as Router, Routes, Route, useParams } from 'react-router-dom';

// importing the pages
import ChatList from "./screens/ChatList";
import ChatWindow from "./screens/ChatWindow";
import NewChat from "./screens/NewChat";

function App() {

  

  return (
    <Router className='AppContainer'>
      <Routes>
        <Route path="/" element={<ChatList />} />
        <Route path="/chat/:chatId" element={<ChatWindow />} />
        <Route path="/new-chat" element={<NewChat />} />
      </Routes>
    </Router>
  );
}


export default App;
