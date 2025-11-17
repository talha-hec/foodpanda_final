import React from 'react';
import './cusines.css';

function Cuisines({ name, image }) {
    return (
        <div className="cuisinesDiv">
            <img src={image} alt={name} className="cuisinesImg" />
            <p className="cuisinesText">{name}</p>
        </div>
    );
}
export default Cuisines;