import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const Update = () => {
  const [data, setData] = useState({
    title: "",
    price: "",
    description: "",
    categoryId: "",
    images: ["https://placehold.co/600x400"]
  });

  const { id } = useParams();
  const navigate = useNavigate();

  // 🔹 Fetch single product data by ID
  useEffect(() => {
    async function fetch() {
      try {
        const res = await axios.get(`https://api.escuelajs.co/api/v1/products/${id}`);
        console.log(res.data);
        setData({
          title: res.data.title,
          price: res.data.price,
          description: res.data.description,
          categoryId: res.data.category.id,
          images: res.data.images
        });
      } catch (error) {
        console.error(error);
      }
    }
    fetch();
  }, [id]);

  // 🔹 Handle form input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  // 🔹 Handle update submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const productData = {
        title: data.title,
        price: Number(data.price),
        description: data.description,
        categoryId: Number(data.categoryId),
        images: data.images
      };

      await axios.put(`https://api.escuelajs.co/api/v1/products/${id}`, productData);
      toast.success("✅ Product updated successfully!");
      navigate("/admin/view");
    } catch (error) {
      console.error(error);
      toast.error("❌ Update failed!");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Update Product</h2>

      <form onSubmit={handleSubmit}>
        <label>Title:</label>
        <input
          type="text"
          name="title"
          value={data.title}
          onChange={handleChange}
        />
        <br />

        <label>Price:</label>
        <input
          type="number"
          name="price"
          value={data.price}
          onChange={handleChange}
        />
        <br />

        <label>Description:</label>
        <input
          type="text"
          name="description"
          value={data.description}
          onChange={handleChange}
        />
        <br />

        <label>Category ID:</label>
        <input
          type="number"
          name="categoryId"
          value={data.categoryId}
          onChange={handleChange}
        />
        <br />

        <button type="submit">Update</button>
      </form>
    </div>
  );
};

export default Update;
