import React from 'react';
import CompanyLogo from "../assets/CompanyLogo.png";
import FaGlobe from '@mui/icons-material/Language';
import FaMapMarkerAlt from '@mui/icons-material/PlaceOutlined';
import FaShoppingCart from '@mui/icons-material/ShoppingBasketOutlined';
import ExpandMore from '@mui/icons-material/ExpandMore';
import "./header.css";
/* npm install @mui/icons-material @mui/material @emotion/react @emotion/styled */

function Header() {
    return (
        <header>
            <div className="logoBox">
                <img
                    src={CompanyLogo}
                    alt="Foodpanda"
                    className="CompanyLogoImg"
                />
            </div>

            <div className="addressBox">
                <FaMapMarkerAlt className="LocationImg" />
                <p>New address Service Road W Islamabad</p>
            </div>

            <div className="buttonBox">
                <button className="btnLogin">Log in</button>
                <button className="btnSignup">Sign up for free delivery</button>
                <div className="langDiv">
                    <button className="langbutton">
                        <FaGlobe className="Globeimg" />
                        <span>EN</span>
                        <ExpandMore className="ArrowIcon" />
                    </button>
                    <div className="dropdown">
                        <div className="option">
                            English
                            <span className="check">✔</span>
                        </div>
                    </div>
                </div>
                <button className="cart">
                    <FaShoppingCart className="Shoppingimg" />
                </button>
            </div>
        </header >
    );
}
export default Header;