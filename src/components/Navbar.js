
import React from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

export default  function Navbar(){
    const count=useSelector((state)=> state.cart.cartItems.length);
    return(
        <nav className="nav">
            <Link  to ="/" className="logo" >sharath mart</Link>
            <Link  to ="/cart" className="cart" >cart({count})</Link>
        </nav>
    );

}