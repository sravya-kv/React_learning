// import React from 'react'
import "./card.css";

function Card({title, desc, price}) {
  if(price < 0)
    console.log("Invalid price")
  return (
    <div className="main">
      <div className="outer-box">
        <div className="grey">
            Hello
        </div>
        <div className="details">
          <p className="title">{title}</p>
          <p className="desc">{desc} </p>

        </div>
        <div className="wrap-box">
          <div className="left-box">
            {price}
          </div>
          <div className="right-box">
            Buy Now
          </div>
        </div>
      </div>
      
    </div>
  );
}

export default Card;
