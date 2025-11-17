import React from 'react';
import './sidebar.css';
import imp from "../assets/Badge.png";

function Sidebar() {
    return (
        <aside>
            <h3 className='title'>Filters</h3>
            <div className='group'>
                <p className='heading'>Sort by</p>
                <label><input type='radio' name='sort' />Relevance</label>
                <label><input type='radio' name='sort' />Fastest Delivery</label>
                <label><input type='radio' name='sort' />Distance</label>
                <label><input type='radio' name='sort' />Top Rated</label>
            </div>

            <div className='group'>
                <p className='heading'>Quick Filters</p>
                <button className='tagButton'>Ratings 4+</button>
                <button className='tagButton'>
                    <img
                        src={imp}
                        alt="Star"
                        className="Star"
                    />
                    Super Restaurant
                </button>
            </div>

            <div className='group'>
                <p className='heading'>Offers</p>
                <label><input type='checkbox' />Free delivery</label>
                <label><input type='checkbox' />Accepts vouchers</label>
                <label><input type='checkbox' />Deals</label>
            </div>

            <div className='group'>
                <p className='heading'>Cuisines</p>
                <input className='search' type='text' placeholder='Search for cuisine' />
                <div className='listDiv'>
                    <label><input type='checkbox' />American</label>
                    <label><input type='checkbox' />BBQ</label>
                    <label><input type='checkbox' />Beverages</label>
                    <label><input type='checkbox' />Biryani</label>
                    <label><input type='checkbox' />Broast</label>
                    <label><input type='checkbox' />Burgers</label>
                    <label><input type='checkbox' />Cakes & Bakery</label>
                    <label><input type='checkbox' />Chinese</label>
                    <label><input type='checkbox' />Continental</label>
                    <label><input type='checkbox' />Desserts</label>
                    <label><input type='checkbox' />Fast Food</label>
                    <label><input type='checkbox' />Haleem</label>
                    <label><input type='checkbox' />Halwa Puri</label>
                    <label><input type='checkbox' />Healthy Food</label>
                    <label><input type='checkbox' />Ice Cream</label>
                    <label><input type='checkbox' />Japanese</label>
                    <label><input type='checkbox' />Karahi & Handi</label>
                    <label><input type='checkbox' />Middle Eastern</label>
                    <label><input type='checkbox' />Nihari</label>
                    <label><input type='checkbox' />Pakistani</label>
                    <label><input type='checkbox' />Paratha</label>
                    <label><input type='checkbox' />Pasta</label>
                    <label><input type='checkbox' />Pizza</label>
                    <label><input type='checkbox' />Pulao</label>
                    <label><input type='checkbox' />Qeema</label>
                    <label><input type='checkbox' />Samosa</label>
                    <label><input type='checkbox' />Sandwiches</label>
                    <label><input type='checkbox' />Savouries</label>
                    <label><input type='checkbox' />Seafood</label>
                    <label><input type='checkbox' />Shakes</label>
                    <label><input type='checkbox' />Shawarma</label>
                    <label><input type='checkbox' />Steak</label>
                    <label><input type='checkbox' />Tea & Coffee</label>
                    <label><input type='checkbox' />Thai</label>
                    <label><input type='checkbox' />Vegetarian</label>
                    <label><input type='checkbox' />Western</label>
                    <label><input type='checkbox' />Wraps & Rolls</label>
                </div>
            </div>

            <div className='group'>
                <p className='heading'>Price</p>
                <div className='priceBtns'>
                    <button className='$'>$</button>
                    <button className='$$'>$$</button>
                    <button className='$$$'>$$$</button>
                </div>
            </div>
        </aside>
    );
}
export default Sidebar;