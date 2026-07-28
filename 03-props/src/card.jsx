import React from 'react'


const Card = (props) => {

  console.log(props);
  


  return (
    <div className="card">
      <img src={props.img} alt="" />
      <h1>{props.user},{props.age}</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel, voluptate ipsa? Minima, impedit magnam? </p>
      <button>View Profile</button>
    </div>
  );
};
export default Card;





























































