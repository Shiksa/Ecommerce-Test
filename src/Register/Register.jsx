import axios from "axios";
import React, { useState } from "react";
import styles from './register.module.css'
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Register = () => {
    const navigate = useNavigate()
    const [register, setRegister] = useState({
        name: "",
        email: "",
        password: "",
        avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3AYCWmA7blDWZVR_OFdzNC4NKQ71An4RWGA&s"
    })

    const handlechange = (e) => {
        const { name, value } = e.target;
        setRegister({ ...register, [name]: value })
    }
    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            await axios.post("https://api.escuelajs.co/api/v1/users/", register);
            toast.success("Registration done!!!!")
            navigate("/login")
        } catch (error) {
            console.log(error);
        }
    }
    return (
        <>
            <form action="" id={styles.main}>
                <fieldset>
                    <legend>Register</legend>
                    <table>
                        <tbody>
                            <tr>
                                <td>
                                    <label htmlFor="">Name:</label>
                                </td>
                                <td>
                                    <input type="text" name="name" id="name" onChange={handlechange} />
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <label htmlFor="">Email:</label>
                                </td>
                                <td>
                                    <input type="email" name="email" id="email" onChange={handlechange} />
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <label htmlFor="">Password:</label>
                                </td>
                                <td>
                                    <input type="password" name="password" id="password" onChange={handlechange} />
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <button type="submit" onClick={handleSubmit}>Register</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </fieldset>
            </form>
        </>
    )
}
export default Register
