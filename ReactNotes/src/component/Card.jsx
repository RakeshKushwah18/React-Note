import React from 'react'
import { Scale, X } from 'lucide-react';

const Card = (props) => {
  // console.log(props.num,props.id,props.top) 

  return (
    <div>
      <div id="scl" className="h-70 w-49 p-2 relative text-black  bg-white overflow-auto ">
        <div className="sticky top-0 right-0 flex  justify-between items-center bg-white text-2xl mb-2 font-bold"><h2 >{props.id}. {props.top} </h2>
        <X onClick={(e)=>{props.delete(props.num)}} className="cursor-pointer bg-red-400
" size={30} color="#000000" strokeWidth={2.5} /> </div>
        <p className="p-1  tracking-tight font-semibold opacity-75 leading-4.5">{props.detail}</p>
      </div>
    </div>
  )
}

export default Card