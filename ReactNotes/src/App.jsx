import React, { useState } from "react";
import Card from "./component/Card"
// import { Scale, X } from 'lucide-react';


const App = () => {

  const [task, setTask] = useState([])
  const [town, setTown] = useState('')
  const [details, setDetails] = useState('')

  const Topic = (e) => {
    setTown(e.target.value)
  }
  const detailed = (e) => {
    setDetails(e.target.value)
  }
  const submitHandler = (e) => {
    e.preventDefault()
    const copyTask = [...task]
    copyTask.push({town,details})
    setTask(copyTask)
    
    console.log("Submited...", town, "&", details);
    setTown('')
    setDetails('')
    console.log(task);
    
  }
  const deleteNote = (e)=>{
    console.log("deleting",e);
    const copyTask = [...task]
    copyTask.splice(e,1)
    setTask(copyTask)

    //we can use .filter() also ...... 

  }


  return (
    <div className="bg-black overflow-auto text-white h-screen w-screen">
      <div className="lg:flex justify-between ">
        <form onSubmit={(e) => {
          submitHandler(e)
        }} className="   flex gap-8 p-9 lg:w-1/2 border-r flex-col  text-center ">
          <h1 className="text-3xl font-bold tracking-wider">Add Notes</h1>
          <input value={town} onChange={(e) => { Topic(e) }
          } type="text" placeholder="Enter Topic" className="h-10 p-3 text-xl font-semibold   border-2 outline-0 " />
          {/* <input type="text" placeholder="Enter Topic" className=" " /> */}
          <textarea value={details} onChange={(e) => { detailed(e) }} placeholder="Enter Detailes..." className="border-2 h-30 p-3 text-xl font-semibold flex justify-items-start  outline-0 text-white w-full "></textarea>
          <button className="py-3 px-11 cursor-pointer
 rounded-2xl bg-green-600" type="submit" >Submit</button>
        </form>

        <div className=" p-2 lg:w-1/2 flex justify-between items-center flex-col gap-9   overflow-hidden  ">
          <h1 className="text-3xl font-bold tracking-wider">Recent Notes</h1>
          <div className="flex h-full gap-3 shrink-0 flex-wrap  overflow-hidden">

            {task.map((elem,idx)=>(
              <Card delete={deleteNote} num={idx} id={idx+1} detail={elem.details} top={elem.town} />
              
              ))}
            
           {/* {users.map((user,key)=>(
      // console.log(user,key);  
      <Card  key={user.id} data={user}/>
    ))}   */}
            

          </div>


        </div>

      </div>
    </div>
  );
};

export default App;
