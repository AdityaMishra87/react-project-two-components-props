import React from 'react'
import adityamishra from '../assets/adityamishra.jpg'
import "./UserCard.css"



const UserCard = (props) => {
  return (
    <div className='User-container' style={props.style}>
        <p id='Title'>{props.name}</p>
        <img id= 'image' src={props.image} alt={props.name} />
        <p id= 'user-description'>{props.description}</p>

      
    </div>
  )
}

export default UserCard
