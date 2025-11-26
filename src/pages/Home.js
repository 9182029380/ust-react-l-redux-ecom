import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../redux/ProductSlice";
import ProductCard from "../components/ProductCard";

export default function Home() {
    const dispatch = useDispatch();
    const { items, loading } = useSelector((state) => state.products);

    const [search, setSearch] = useState("");

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    const filtered = items.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <input className="search"
                   placeholder="Search Product..."
                   onChange={(e) => setSearch(e.target.value)}
            />

            {loading && <h2>Loading...</h2>}

            <div className="grid">
                {filtered.map((item) => (
                    <ProductCard item={item} key={item.id} />
                ))}
            </div>
        </div>
    );
}
