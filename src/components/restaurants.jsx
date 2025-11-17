import react from 'react';
import { useMemo } from "react";
import "./restaurants.css";

function Restaurants({ name, image }) {

    const randomizer = useMemo(() => {
        const restRatings = (Math.random() * (4.9 - 4.1) + 4.1).toFixed(1);
        const restReviews = Math.floor(Math.random() * (10000 - 100) + 100);
        const priceTags = ["$", "$$", "$$$"];
        const restPrice = priceTags[Math.floor(Math.random() * (priceTags.length - 1))];
        const allCuisineTypes = [
            'Pizza', 'Burger', 'Biryani', 'FastFood', 'IceCream', 'Desserts', 'Shawarma', 'Chinese',
            'Pasta', 'CakesBakery', 'BBQ', 'Paratha', 'Broast', 'Samosa', 'KarahiHandi', 'Pulao', 'Thai',
            'Haleem', 'Stakes', 'SeaFood', 'Nihari', 'TeaCoffe', 'Shakes'
        ];
        const restCuisine = allCuisineTypes[Math.floor(Math.random() * (allCuisineTypes.length - 1))];
        const restDeliveryTime = Math.random() > 0.5
            ? "15-40 min"
            : "25-60 min";
        const restCharges = Math.floor(Math.random() * (199 - 129 + 1)) + 129;
        return { restRatings, restReviews, restPrice, restCuisine, restDeliveryTime, restCharges };
    }, []);

    return (
        <div className="restaurantDiv">
            <img
                src={image}
                alt={name}
                className="restrauntImg"
            />
            <div className="belowImage">

                <div className="TopDiv">
                    <div><h3 className="RestrauntName">{name}</h3></div>
                    <div>
                        <span className="RestrauntRating">★ {randomizer.restRatings}</span>
                        <span className="RestrauntReview">({randomizer.restReviews})</span>
                    </div>
                </div>

                <div className="MidDiv">
                    <span>{randomizer.restPrice}</span>
                    <span className="dot">•</span>
                    <span>{randomizer.restCuisine}</span>
                    <span className="dot">•</span>
                    <span className="instoreText">In-store Prices</span>
                </div>

                <div className="lastDiv">
                    <span>{randomizer.restDeliveryTime}</span>
                    <span className="dot">•</span>
                    <span>Rs {randomizer.restCharges} delivery</span>
                </div>
            </div>
        </div>
    );
}
export default Restaurants;  