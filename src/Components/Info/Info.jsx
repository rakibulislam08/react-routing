import React, { use } from 'react';

const Info = ({infoPromised}) => {
    const info = use(infoPromised);
    console.log(info);
    
    return (
        <div>
            <h2>this is all users data info </h2>
        </div>
    );
};

export default Info;