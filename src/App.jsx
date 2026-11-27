
import Mobiles from "./components/Mobiles";
import Watches from "./components/watches";
//import { useState } from "react";
function App(){

  {/*let[student,setStudent]=useState("Kass");
  let[age,setAge]=useState("19")
  let name="Jaya Priya"
  let Age="18"
  function change(){
    setStudent("Mahi")
    name="Divss"
    console.log(name)
  }
  function changeage(){
    setAge("20")
  }*/}
    return(
      <>
      <h1>Watches</h1>
      <h2>Welcome To Shop</h2>
      <Watches/>
      <Mobiles/>
      {/*<h1>{student}</h1>
      <h1>{name}</h1>
      <h1>{age}</h1>
      <button onClick={change}>Change Name</button>
      <button onclick={changeage}>Change age</button>*/}
      </>
    )
}

export default App;