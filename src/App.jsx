import { useEffect, useState } from "react";
import InputText from "./components/InputText";
import ChatContent from "./components/ChatContent";
import { useDispatch, useSelector } from "react-redux";
import { sendMessage } from "./redux/thunks/chatThunks";

function App() {

  const dispatch = useDispatch();
  const { answer } = useSelector((state) => state.answer);
  const [query, setQuery] = useState('')
  const [messages, setMessages] = useState([]);

  const handleSend = () => {
    if (!query.trim()) return;

    setMessages(prev => [...prev, { id: Date.now(), type: "user", text: query }]);
    
    dispatch(sendMessage({ message: query }));
    setQuery("");
  };

  useEffect(() => {
    if (answer) {
      setMessages(prev => [...prev, { id: Date.now(), type: "bot", text: answer }]);
    }
  }, [answer]);

  return (
    <>
      <h1 className='text-2xl font-bold text-cyan-600 text-center mt-4'>Bot Conversacional</h1>

      <ChatContent messages={messages} setMessages={setMessages} />

      <div className="absolute top-10/12 right-0 left-0 md:left-2/12 mx-10">
        <InputText
          query={query}
          setQuery={setQuery}
          handleSend={handleSend}
        />
      </div>

    </>
  )
}

export default App
