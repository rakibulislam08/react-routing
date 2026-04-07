import React from 'react';
import { Outlet } from 'react-router';


import Homr from '../Homr/Homr';

const Roots = () => {
    return (
        <div>
            <Homr></Homr>
           <h1>hello router</h1>
            
           <Outlet></Outlet>
        </div>
    );
};

export default Roots;