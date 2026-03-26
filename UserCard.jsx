import React from 'react'
import "./UserCard.css"
function UserCard({user}) {
  return (
     <div className="card">
    <h3>{user.name}</h3>
    <p>Email: {user.email}</p>
    <p>City: {user.city}</p>
    <p>Age: {user.age}</p>
    <p>Phone: {user.phone}</p>
    </div>
  );
}
export default UserCard;