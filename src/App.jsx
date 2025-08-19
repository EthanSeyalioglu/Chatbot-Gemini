import ChatBox from './components/ChatBox';
import './App.css';
import './index.css';

function App() {

  return (
      <>
          <div className="ChatPage">
              <div className="title-text">
                  <h1 className="chatbox-title">ChitChat Bot</h1>
                  <p>Powered By Gemini</p>
              </div>
              <ChatBox/>
          </div>
      </>
  )
}

export default App
