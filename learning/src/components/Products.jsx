// import React from 'react'
import Card from "./Card"
import "./Products.css"

function Products() {

  const productsData =[
    {
      id:1,
      name:"Iphone",
      desc:"Apple iphone 17 Pro",
      price:"70,000"
    },
        {
      id:2,
      name:"OnePlus",
      desc:"Oneplus 13s",
      price:"70,000"
    },
        {
      id:3,
      name:"Samsung",
      desc:"Samsung s23",
      price:"70,000"
    },


        {
      id:4,
      name:"Nokia",
      desc:"11011",
      price:"70,000"
    }
  ]



  return (
    <div className="product-layout">



        {
          productsData?.map((item)=>{
            return(
              <Card key={item.id} title={item.name} desc={item.desc} price={item.price}/>
            )
          })
        }







    </div>
  )
}

export default Products
