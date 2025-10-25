import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const View = () => {
    const [data, setData] = useState([]);
    const navigate = useNavigate();
    useEffect(() => {
        async function fetchData() {
            try {
                const res = await axios.get("https://api.escuelajs.co/api/v1/products");
                console.log(res.data);
                setData(res.data);
            } catch (error) {
                console.log(error);
            }
        }
        fetchData();
    }, []);

    const handleDelete = async (id) => {
        try {
            await axios.delete(`https://api.escuelajs.co/api/v1/products/${id}`);
            alert("Product deleted!");
            setData(data.filter((item) => item.id !== id)); // remove deleted one locally
        } catch (error) {
            console.error("Delete failed:", error);
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>All Products</h2>
            {data.length > 0 ? (
                data.map((x) => (
                    <div key={x.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
                        <img
                            src={x.images?.[0]}
                            alt={x.title}
                            width="100"
                            style={{ borderRadius: "6px" }}
                        />
                        <h3>{x.title}</h3>
                        <p>💰 Price: ₹{x.price}</p>
                        <p>📦 Category: {x.category?.name}</p>
                        <p>{x.description}</p>

                        <button onClick={() => navigate(`/admin/update/${x.id}`)}>✏️ Edit</button>
                        <button onClick={() => handleDelete(x.id)}>🗑 Delete</button>
                    </div>
                ))
            ) : (
                <p>Loading...</p>
            )}
        </div>
    );
};

export default View;
