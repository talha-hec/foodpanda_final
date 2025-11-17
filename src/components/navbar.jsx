import React from 'react';
import FaTruck from '@mui/icons-material/DeliveryDiningOutlined';
import FaHandHoldingUsd from '@mui/icons-material/DirectionsRun';
import FaShoppingBasket from '@mui/icons-material/LocalMallOutlined';
import FaStore from '@mui/icons-material/Storefront';
import FaUtensils from '@mui/icons-material/RoomServiceOutlined';
import "./navbar.css";

/* npm install @mui/icons-material @mui/material @emotion/react @emotion/styled */

function Navbar() {
    return (
        <nav>
            <ul className="listbar">
                <li className="currentTab">
                    <FaTruck className="navLogo" />
                    Delivery
                </li>
                <li>
                    <FaHandHoldingUsd className="navLogo" />
                    Pick-up
                </li>
                <li>
                    <FaShoppingBasket className="navLogo" />
                    Pandamart
                </li>
                <li>
                    <FaStore className="navLogo" />
                    Shops
                </li>
                <li>
                    <FaUtensils className="navLogo" />
                    Caterers
                </li>
            </ul>
        </nav>
    );
}
export default Navbar;