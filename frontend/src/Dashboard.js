import { useState } from "react";
import api from "./api";

export default function Dashboard(){
  const [data,setData]=useState({});
  const [result,setResult]=useState(null);

  const calc = async()=>{
    const res = await api.post("/carbon/calculate",data);
    setResult(res.data);
  };

  return(
    <div>
      <input placeholder="transport"
        onChange={e=>setData({...data,transport:e.target.value})}/>
      <input placeholder="electricity"
        onChange={e=>setData({...data,electricity:e.target.value})}/>
      <input placeholder="food"
        onChange={e=>setData({...data,food:e.target.value})}/>
      <button onClick={calc}>Calculate</button>

      {result && <h2>{result.footprint}</h2>}
    </div>
  );
}