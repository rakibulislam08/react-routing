import React from 'react';
import { Link , NavLink } from 'react-router';
import './homr.css'
const Homr = () => {
    return (
        <div>
            <h2>This is  home section</h2>
            <nav>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/navbar">Navbar</NavLink>
                <NavLink to="/footer">Footer</NavLink>
                <NavLink to="/cards">Cards</NavLink>
                <NavLink to="/users">Users</NavLink>
                <NavLink to="/users2">Users2</NavLink>
                <NavLink to = "/info">Info</NavLink>
            </nav>
        </div>
    );
};

export default Homr;