import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increaseQty, decreaseQty, removeFromCart } from "../redux/CartSlice";

export default function Cart() {
    const { cartItems } = useSelector((state) => state.cart);
    const dispatch = useDispatch();

    const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

    return (
        <div className="cart-container">
            <h2>Your Cart</h2>

            {cartItems.length === 0 && <h3>No Items in Cart</h3>}

            {cartItems.map((item) => (
                <div className="cart-item" key={item.id}>
                    <img src={item.thumbnail} alt="" />
                    <h4>{item.title}</h4>
                    <p>₹ {item.price * item.qty}</p>

                    <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>
                    <span>{item.qty}</span>
                    <button onClick={() => dispatch(increaseQty(item.id))}>+</button>

                    <button className="remove" onClick={() => dispatch(removeFromCart(item.id))}>
                        Remove
                    </button>
                </div>
            ))}

            <h3>Total: ₹ {total}</h3>
        </div>
    );
}
