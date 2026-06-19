import { useState } from "react";
import api from "./api";

export default function Login(){
  const [data,setData]=useState({});

  const login = async()=>{
    const res = await api.post("/auth/login",data);
    localStorage.setItem("token",res.data.token);
  };

  return(
    <div>
      <input placeholder="email"
        onChange={e=>setData({...data,email:e.target.value})}/>
      <input placeholder="password"
        onChange={e=>setData({...data,password:e.target.value})}/>
      <button onClick={login}>Login</button>
    </div>
  );
}