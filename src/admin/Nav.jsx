import React from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import Style from './Admin.module.css'

const Nav = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        const confirmLogout = window.confirm("Are you sure you want to log out?");
        if (confirmLogout) {
            localStorage.removeItem("token");
            navigate("/login");
        }
    };

    return (
        <>
            <nav className={Style.main}>
                <article className={Style.a}>
                    <h1>Admin</h1>
                </article>
                <aside className={Style.a1}>
                    <ul>
                        <li>
                            <Link to="/admin/create">Create</Link>
                        </li>
                        <li>
                            <Link to="/admin/view">View</Link>
                        </li>
                        <li>
                            <button onClick={handleLogout}>Logout</button>
                        </li>
                    </ul>
                </aside>
            </nav>
            <Outlet />
        </>
    )
}
export default Nav