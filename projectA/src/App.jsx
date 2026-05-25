import React from "react";
import Card from "./Card.jsx"

const users = [
{
  id: 1,
  name: "Wade Wilson",
  role: "UI/UX Designer",
  company: "Epic Coders",
  price: "$55/hr",
  skills: ["UI", "UX", "Photoshop"],
  extra: "+4",
  desc: "Wade is 32 Year old UI/UX designer with an impressive portfolio.",
  image: "https://images.unsplash.com/photo-1629125972679-3ce2e5567116?w=600"
},
{
  id: 2,
  name: "Tony Stark",
  role: "Frontend Developer",
  company: "Stark Industries",
  price: "$80/hr",
  skills: ["React", "JS", "Tailwind"],
  extra: "+2",
  desc: "Tony builds high-end scalable frontend systems.",
  image: "https://images.unsplash.com/photo-1587674975410-15f2fbac435a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fG1vZGVsJTIwYm95fGVufDB8fDB8fHww"
},
{
  id: 3,
  name: "Peter Parker",
  role: "Full Stack Dev",
  company: "Daily Bugle",
  price: "$40/hr",
  skills: ["Node", "MongoDB", "Express"],
  extra: "+3",
  desc: "Passionate full stack developer with strong backend skills.",
  image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=600"
},
{
  id: 4,
  name: "Bruce Wayne",
  role: "Product Designer",
  company: "Wayne Tech",
  price: "$90/hr",
  skills: ["Figma", "UI", "UX"],
  extra: "+5",
  desc: "Designs premium products with high usability.",
  image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=600"
},
{
  id: 5,
  name: "Clark Kent",
  role: "Backend Dev",
  company: "Daily Planet",
  price: "$60/hr",
  skills: ["Java", "Spring", "API"],
  extra: "+2",
  desc: "Strong backend developer with scalable systems experience.",
  image: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=600"
},
{
  id: 6,
  name: "Natasha Romanoff",
  role: "Security Analyst",
  company: "Shield",
  price: "$75/hr",
  skills: ["Cyber", "Network", "Ethical Hacking"],
  extra: "+3",
  desc: "Expert in cybersecurity and penetration testing.",
  image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600"
},
{
  id: 7,
  name: "Steve Rogers",
  role: "Team Lead",
  company: "Avengers",
  price: "$70/hr",
  skills: ["Leadership", "Agile", "Scrum"],
  extra: "+4",
  desc: "Experienced team leader managing large projects.",
  image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600"
},
{
  id: 8,
  name: "Diana Prince",
  role: "UX Researcher",
  company: "Amazon Labs",
  price: "$65/hr",
  skills: ["Research", "UX", "Testing"],
  extra: "+2",
  desc: "User-focused research specialist.",
  image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600"
},
{
  id: 9,
  name: "Barry Allen",
  role: "Frontend Dev",
  company: "Central Tech",
  price: "$50/hr",
  skills: ["HTML", "CSS", "JS"],
  extra: "+3",
  desc: "Fast and efficient frontend developer.",
  image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600"
},
{
  id: 10,
  name: "Logan",
  role: "DevOps Engineer",
  company: "X Corp",
  price: "$85/hr",
  skills: ["AWS", "Docker", "CI/CD"],
  extra: "+4",
  desc: "Handles deployment and infrastructure like a pro.",
  image: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=600"
}
];
const App = () => {
  return (
   <div className="flex flex-wrap gap-6 justify-center p-5">
    {users.map((user,key)=>(
      // console.log(user,key);  
      <Card  key={user.id} data={user}/>
    ))}

   </div>
  );
};

export default App;
