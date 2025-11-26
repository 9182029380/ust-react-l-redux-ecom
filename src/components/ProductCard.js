import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/CartSlice";

export default function ProductCard({ item }) {
    const dispatch = useDispatch();

    return (
        <div className="card">
            <img src={item.thumbnail} alt="img" />
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <p>₹ {item.price}</p>

            <button onClick={() => dispatch(addToCart(item))}>Add to Cart</button>
        </div>
    );
}
