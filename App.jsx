import React from 'react'
import UserCard from './UserCard';
import "./App.css";

function App() {
  const users =[
    {
     id :1,
     name: "Arun",
     email: "arun@gmail.com",
     city: "Chennai",
     age: 25,
     Phone: 9597217747
    },
    {
     id :2,
     name: "Ashok",
     email: "ashok@gmail.com",
     city: "trichy",
     age: 24,
     Phone: 9097517743
    },
    {
     id :3,
     name: "Nivetha",
     email: "Nivi@gmail.com",
     city: "Madhurai",
     age: 23,
     Phone: 9080217726
    },
    {
     id :4,
     name: "Muthu",
     email: "muthu@gmail.com",
     city: "Coimbatore",
     age: 21,
     Phone: 7017217256
    },
    {
     id :5,
     name: "Shalini",
     email: "shals@gmail.com",
     city: "Rajapalayam",
     age: 23,
     Phone: 6352484247
    },
  ];
  return (
    <div className="container">
      <h1 className="title">User List</h1>
      <div className="card-container">
        {users.map((user)=>(
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
};
export default App;