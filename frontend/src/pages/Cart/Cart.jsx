// import React from 'react'
import "./Cart.css";
import { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";
const Cart = ()=> {
  const { cartItems, food_list, removeToCart,getTotalCartAmount,url} = useContext(StoreContext);
  console.log( food_list);
  const navigate = useNavigate();
  return (
    <div className="cart">
      <div className="cart-itmes">
        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {food_list.map((item, index) => {
          if (cartItems[item._id]>0) {
            return (<div key={index}>
              <div>

              <div className="cart-items-title cart-items-item">
                <img src={url+"/images/"+item.image} alt="" />
                <p>{item.name}</p>
                <p>${item.price}</p>
                <div>{cartItems[item._id]}</div>
                <p>${item.price*cartItems[item._id]}</p>
                {/* <p className='cart-items-remove-icon' onClick={()=>removeFromCart(item.food_id)}>x</p> */}
                <p onClick = {()=>removeToCart(item._id)}className="cross">x</p>
              </div>
             <hr/>
              </div>
            </div>)}
        })}
      </div>
      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Total</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr/>
            <div className="cart-total-details">
              <p>Delivery Charge</p>
              <p>${getTotalCartAmount===0?0:5}</p>
            </div>
            <hr/>
            <div className="cart-total-details">
              <p>Total</p>
              <p>${getTotalCartAmount()===0?0:getTotalCartAmount()+5}</p>
            </div>
          </div>
          <button onClick={() => navigate("/order")}>Proceed to checkout</button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
