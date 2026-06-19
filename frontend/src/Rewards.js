import { useEffect,useState } from "react";
import api from "./api";

export default function Rewards(){
  const [rewards,setRewards]=useState([]);

  useEffect(()=>{
    api.get("/rewards").then(res=>setRewards(res.data));
  },[]);

  return(
    <div>
      {rewards.map(r=>(
        <div key={r._id}>
          <h3>{r.brand}</h3>
          <button onClick={()=>alert(r.code)}>Redeem</button>
        </div>
      ))}
    </div>
  );
}