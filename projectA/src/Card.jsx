import React from "react";
import { Building2 } from "lucide-react";

// naam={user.name} company={user.company}   role={user.role}

const Card = ({ data }) => {
  return (
    <div>
      <div className="card bg-black text-white rounded-xl min-h-[420px] w-72  flex flex-col justify-between overflow-hidden">


        <div className="man2">
        {/* TOP */}
        <div className="top">
          <div className="avail">
            {/* ise bhi thik krna sabhi ek time pr available nhi ho sakte, company or self me if-else lgega  */}
            <h4> available</h4>
          </div>  
          
          <h2>{data.price}</h2>
        </div>
        {/* IMAGE */}
        <div className="i1">
          <img
            src={data.image}
            className="w-30 aspect-square rounded-full object-cover border-4 border-white"
          />
        </div>
        {/*mid*/}
        <div className="mid">
          <h1>{data.name}</h1>
          <p>{data.role}</p>
          <h3>
            {/* if ({data.company}) {
              
            } */}
            <Building2 size={16} color="#67aeffed" strokeWidth={1.6} />
            {data.company}
          </h3>
        </div>
        <div className="botum">
          <div className="skills ">
            <h2 className="cursor-pointer 
  hover:bg-blue-400 hover:scale-105  
  transition-all duration-300">{data.skills[0]}</h2>
            <h2 className="cursor-pointer 
  hover:bg-blue-400 hover:scale-105  
  transition-all duration-300">{data.skills[1]}</h2>
            <h2 className="cursor-pointer 
  hover:bg-blue-400 hover:scale-105  
  transition-all duration-300">{data.skills[2]}</h2>
            <h2 className="num cursor-pointer 
  hover:bg-blue-400 hover:scale-105  
  transition-all duration-300">{data.extra}</h2>
          </div>
          <p>{data.desc}</p>
        </div>
      </div>
        
        <div className="mt-auto h-10 ">
          <hr className="" />
          <h3
            className="text-center flex items-center justify-center h-full font-bold cursor-pointer 
  hover:bg-blue-400 hover:scale-105  
  transition-all duration-300 "
          >
            VIEW PROFILE
          </h3>
        </div>
      </div>
    </div>
  );
};

export default Card;
