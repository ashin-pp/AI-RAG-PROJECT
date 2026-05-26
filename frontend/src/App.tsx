import { useState } from "react";
function App(){
  const [message,setMessage]=useState("");
  const [response,setResponse]=useState("");
 const [loading,setLoading]=useState(false)
  const sendMessage=async()=>{
    setLoading(true)
    const res=await fetch(
      'http://localhost:5000/api/chat',
      {
        method:"POST",
        headers:{
          "Content-type":"application/json"
        },
        body:JSON.stringify({message})
      }
    )
    const data=await res.json();
    setResponse(data.response);
    setLoading(false)
  }
return (
  <div className="container">

    <h1>Local AI Chat</h1>

    <input
      value={message}
      onChange={(e) => setMessage(e.target.value)}
      placeholder="Ask something"
    />

    <button onClick={sendMessage}>
      Send
    </button>

    <div className="response">
      {loading?"Ai is thinking....":response}
    </div>

  </div>
);
}

export default App