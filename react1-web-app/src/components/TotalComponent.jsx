import { useState } from "react"
function TotalComponent(){
    const [show,setShow]= useState(true)
    
    const [data,setData]= useState([
    {id:1,name:"เฮง",gender:"ชาย"},
    {id:2,name:"เสก",gender:"ชาย"}
  ])
    return(
 <>
        <h1>จำนวนประชากร {data.length}</h1>
<button onClick={()=>setShow(!show)}>{show? "ซ่อน":"แสดง"}</button>
<ul>
  {show && data.map((item) => (
    <li key={item.id}>{item.id} | {item.name} | {item.gender}</li>
  ))}
</ul>
</>
    )
}

export default TotalComponent