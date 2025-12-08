import { useEffect , useState } from "react";
import socket from "./socket";
import Chat from "./chat"

function App(){
  const [room , setRoom] = useState("")
  const [name , setName] = useState("")
  const [IsjoinRoom , setIsJoinRoom] = useState(false)

  const leaveRoom = () => {
    setIsJoinRoom(false);
    setRoom("");
    setName("");
  };
  useEffect(()=>{
socket.on("connect",()=>{
  console.log("Connected to server with id:", socket.id);
  socket.emit("greeting","introduction", {name: "React Client" });
  })
 

socket.on("joinedRoom", (roomName) => {
  console.log(`You joined room: ${roomName}`);

});
socket.on("reply", (message) => {
  console.log("Server says:", message);
});
return () => {
  socket.off("connect");
  socket.off("reply");
};
  },[])
  const joinRoom =()=>{
    if(room.trim() === "") return;
    // socket.emit("joinRoom", room);
    // socket.emit("joinRoom", name);
    setIsJoinRoom (true)
  }
  return(
    <>
    { !IsjoinRoom ? (
      <div id="join-room">
      <h1 >Join Room</h1>
      <input type="text" placeholder="Enter your name " value={name} onChange={(e)=> setName (e.target.value)} id="input" />
       <input type="text" placeholder="Room Name" value={room} onChange={(e)=> setRoom (e.target.value)} id="input" />
    <button onClick={joinRoom}>Join Room</button>
    </div>
    ) : (
     <Chat username={name} room={room} leaveRoom={leaveRoom}/>
    )
      
    }
    
   
    </>

  );
}
export default App;