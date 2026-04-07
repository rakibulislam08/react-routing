import React from 'react';
import { useLoaderData } from 'react-router';

const Details = () => {

    const use = useLoaderData();
    const {website, name} = use;
    return (
        <div>
            <h3>here is user details</h3>
            <h4>Name : {name}</h4>
            <h4>Website : {website}</h4>

        </div>
    );
};

export default Details;
