import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Home = () => {
    const [data, setData] = useState([])
    useEffect(() => {
        async function fetch() {
            const { data } = await axios.get(" https://api.escuelajs.co/api/v1/products");
            console.log(data)
            setData(data)
            setData(data)
        }
        fetch()
    }, [])
    return (
        <>
            <h1>Product Details</h1>
            {
                data.map((x) => {
                    return (
                        <div key={x.id}>
                            <img src={x.category.image} alt="" />
                            <h2>{x.category.name}</h2>
                            <h2>{x.price}</h2>
                            <h2>{x.title}</h2>
                        </div>
                    )
                })
            }

        </>
    )
}

export default Home
