import { useEffect, useState } from "react"

const App = () => {
  const [messages, setMessages] = useState(["hi there", "hello"]);
  useEffect(() => {
    const ws = new WebSocket("http://localhost:3000");
    ws.onmessage = (event) => {
      setMessages((m) => ([...m,event.data]))
    }
  },[])
  return (
    <div className="h-screen bg-black">
      <br /><br /><br />
      <div className="h-[95vh]">
      {messages.map(message => <div className="m-8 flex-column"><span className="bg-white text-black rounded p-4 m-4">
        {message}
      </span>
      </div>)}
    </div>
      <div className="w-full bg-white flex">
        <input className="flex-1 p-4"/>
        <button className="bg-purple-600 text-white p-4">Send Message</button>
      </div>
    </div>
  )
}

export default App