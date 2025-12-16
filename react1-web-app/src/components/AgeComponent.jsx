import { useState } from "react"
function AgeComponent(){
    const name="Hello World"
    const [age,setAge]= useState(20)
   
function add(){
  setAge(age+1)
}
function Subtract(){
  setAge(age-1)
}
    return(
        <>
<h1> Say hello! = {name} </h1>
  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis debitis autem qui nemo reprehenderit consequatur officia aut fugit minus sit id quisquam hic est, enim maxime officiis voluptate similique corrupti </p>
  <h3>อายุ = {age}</h3>

  <button onClick={add}>เพิ่ม</button>
  <button onClick={Subtract}>ลด</button>
      </>
     )
}

export default AgeComponent