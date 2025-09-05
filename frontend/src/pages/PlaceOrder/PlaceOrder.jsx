// import React from 'react'
import './PlaceOrder.css'
import { useContext, useState} from "react";
import { StoreContext } from "../../context/StoreContext";
import axios from 'axios';
import { toast } from 'react-toastify';
// import { useNavigate } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
function PlaceOrder() {
  const[payment, setPayment] = useState("cod");
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: ""
})
const { getTotalCartAmount, token, food_list, cartItems, url, setCartItems,currency,deliveryCharge } = useContext(StoreContext);
const navigate = useNavigate();
  const onChangeHandler = (event) => {
    const name = event.target.name
    const value = event.target.value
    setData(data => ({ ...data, [name]: value }))
}
const placeOrder = async (e) => {
  e.preventDefault()
  let orderItems = [];
  food_list.map(((item) => {
      if (cartItems[item._id] > 0) {
          let itemInfo = item;
          itemInfo["quantity"] = cartItems[item._id];
          orderItems.push(itemInfo)
      }
  }))
  let orderData = {
      address: data,
      items: orderItems,
      amount: getTotalCartAmount() + deliveryCharge,
  }
  if (payment === "stripe") {
      let response = await axios.post(url + "/api/order/place", orderData, { headers: { token } });
      if (response.data.success) {
          const { session_url } = response.data;
          window.location.replace(session_url);
      }
      else {
          toast.error("Something Went Wrong")
      }
  }
  else{
      let response = await axios.post(url + "/api/order/placecod", orderData, { headers: { token } });
      if (response.data.success) {
          navigate("/myorders")
          toast.success(response.data.message)
          setCartItems({});
      }
      else {
          toast.error("Something Went Wrong")
      }
  }

}
  // const navigate = useNavigate();
  return (
    <form onSubmit={placeOrder} className="place-order">
      <div className="place-order-left">
        <p className="title">Delivery Information</p>
        <div className="multi-fields">
          <input required name='firstName' onChange={onChangeHandler} type="text" placeholder='First Name' />
          <input required name='lastName' onChange={onChangeHandler} type="text" placeholder='Last Name'/>
        </div>
        <input required name='email' onChange={onChangeHandler} type="text" placeholder='Email'/>
        <input required name='street' onChange={onChangeHandler} type="text" placeholder='Street' />
        <div className="multi-fields">
          <input required name='city' onChange={onChangeHandler} type="text" placeholder='City' />
          <input required name='state' onChange={onChangeHandler} id='state' type="text" placeholder='State'/>
        </div>
        <div className="multi-fields">
          <input required name='zipcode' onChange={onChangeHandler} type="text" placeholder='Zip Code' />
          <input required name='country' onChange={onChangeHandler} id='country' type="text" placeholder='Country'/>
        </div>
        <input required name='phone' onChange={onChangeHandler} type="text" placeholder='Phone' />
      </div>
      <div className="place-order-right">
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
              <p>${currency}</p>
            </div>
            <hr/>
            <div className="cart-total-details">
              <p>Total</p>
              <p>{currency}{getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + deliveryCharge}</p>
            </div>
          </div>
          <button type='submit'>Proceed to checkout</button>
        </div>
      </div>
    </form>
  )
}

export default PlaceOrder