import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Create = () => {
    const [product, setProduct] = useState({
        title: "",
        price: "",
        description: "",
        categoryId: "",
        images: ["https://placehold.co/600x400"]
    });

    const [categories, setCategories] = useState([]); // 👈 store all categories
    const navigate = useNavigate();

    // 🔹 Fetch categories on page load
    useEffect(() => {
        axios
            .get("https://api.escuelajs.co/api/v1/categories")
            .then((res) => setCategories(res.data))
            .catch((err) => console.error(err));
    }, []);

    // 🔹 Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setProduct({ ...product, [name]: value });
    };

    // 🔹 Submit the form
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const productData = {
                ...product,
                price: Number(product.price),
                categoryId: Number(product.categoryId)
            };

            console.log("Sending:", productData);

            await axios.post("https://api.escuelajs.co/api/v1/products/", productData);
            toast.success("✅ Product created successfully!");
            navigate("/admin/view");
        } catch (error) {
            console.error("❌ Error creating product:", error.response?.data || error);
            toast.error("Something went wrong!");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <fieldset>
                <legend>Create Product</legend>

                <label>Title:</label>
                <input type="text" name="title" onChange={handleChange} />
                <br />

                <label>Product Price:</label>
                <input type="number" name="price" onChange={handleChange} />
                <br />

                <label>Description:</label>
                <input type="text" name="description" onChange={handleChange} />
                <br />

                <label>Category:</label>
                <select name="categoryId" onChange={handleChange}>
                    <option value="">-- Select Category --</option>
                    {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                            {cat.name}
                        </option>
                    ))}
                </select>
                <br />

                <button type="submit">Create</button>
            </fieldset>
        </form>
    );
};

export default Create;
