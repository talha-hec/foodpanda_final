import React from 'react';
import "./article.css";
import Cuisines from "./cuisines.jsx";
import Restaurants from './restaurants.jsx';
import Pizza from "../assets/Cuisines/Pizza.webp";
import Burger from "../assets/Cuisines/Burger.webp";
import Biryani from "../assets/Cuisines/Biryani.webp";
import FastFood from "../assets/Cuisines/FastFood.webp";
import IceCream from "../assets/Cuisines/IceCream.webp";
import Desserts from "../assets/Cuisines/Desserts.webp";
import Shawarma from "../assets/Cuisines/Shawarma.webp";
import Chinese from "../assets/Cuisines/Chinese.webp";
import Pasta from "../assets/Cuisines/Pasta.webp";
import CakesBakery from "../assets/Cuisines/Cakes&Bakery.webp";
import BBQ from "../assets/Cuisines/BBQ.webp";
import Paratha from "../assets/Cuisines/Paratha.webp";
import Broast from "../assets/Cuisines/Broast.webp";
import Samosa from "../assets/Cuisines/Samosa.webp";
import KarahiHandi from "../assets/Cuisines/Karahi&Handi.webp";
import Pulao from "../assets/Cuisines/Pulao.webp";
import Thai from "../assets/Cuisines/Thai.webp";
import Haleem from "../assets/Cuisines/Haleem.webp";
import Stakes from "../assets/Cuisines/Stakes.webp";
import SeaFood from "../assets/Cuisines/SeaFood.webp";
import Nihari from "../assets/Cuisines/Stakes.webp";
import TeaCoffe from "../assets/Cuisines/Tea&Coffe.webp";
import Shakes from "../assets/Cuisines/Shakes.webp";
import Anatummy from "../assets/Restaurant/Anatummy.jpg";
import Bablooz from "../assets/Restaurant/Bablooz.jpg";
import Binge from "../assets/Restaurant/Binge.jpg";
import BoomHotnSpice from "../assets/Restaurant/BoomHotnSpice.webp";
import Broadway from "../assets/Restaurant/Broadway.jpg";
import BroastHub from "../assets/Restaurant/BroastHub.jpg";
import BunNCrust from "../assets/Restaurant/BunNCrust.jpg";
import BurgerLab from "../assets/Restaurant/BurgerLab.jpg";
import ButtKarhai from "../assets/Restaurant/ButtKarhai.jpg";
import ChurnStation from "../assets/Restaurant/ChurnStation.jpg";
import DailyDali from "../assets/Restaurant/DailyDali.jpg";
import DoDoChinese from "../assets/Restaurant/DoDoChinese.jpg";
import Domino from "../assets/Restaurant/Domino.webp";
import Dreamville from "../assets/Restaurant/Dreamville.jpg";
import Greeno from "../assets/Restaurant/Greeno.jpg";
import HotBuns from "../assets/Restaurant/HotBuns.jpg";
import HotnChill from "../assets/Restaurant/HotnChill.jpg";
import JaldiJuice from "../assets/Restaurant/JaldiJuice.jpg";
import JhaalChaklan from "../assets/Restaurant/JhaalChaklan.jpg";
import KalsoonKitchen from "../assets/Restaurant/KalsoonKitchen.jpg";
import KarachiNaseeb from "../assets/Restaurant/KarachiNaseeb.jpg";
import KarachiStudent from "../assets/Restaurant/KarachiStudent.jpg";
import KarahiAndTikka from "../assets/Restaurant/Karahi&Tikka.jpg";
import Khababjees from "../assets/Restaurant/Khababjees.jpg";
import KitchenCrust from "../assets/Restaurant/KitchenCrust.webp";
import Layers from "../assets/Restaurant/Layers.jpg";
import McDonalds from "../assets/Restaurant/McDonalds.jpg";
import MumtazKarachi from "../assets/Restaurant/MumtazKarachi.jpg";
import NajeebPizza from "../assets/Restaurant/NajeebPizza.jpg";
import NoshBurger from "../assets/Restaurant/NoshBurger.jpg";
import PITA from "../assets/Restaurant/PITA.jpg";
import QuettaArslan from "../assets/Restaurant/QuettaArslan.jpg";
import QuettaCafe from "../assets/Restaurant/QuettaCafe.jpg";
import QuettaTea from "../assets/Restaurant/QuettaTea.jpg";
import RedApple from "../assets/Restaurant/RedApple.webp";
import SaddiSajji from "../assets/Restaurant/SaddiSajji.jpg";
import Sallys from "../assets/Restaurant/Sallys.jpg";
import SavourFoods from "../assets/Restaurant/SavourFoods.jpg";
import ShawarmaLadz from "../assets/Restaurant/ShawarmaLadz.jpg";
import Smash from "../assets/Restaurant/Smash.webp";
import SoftSwirl from "../assets/Restaurant/SoftSwirl.webp";
import Subway from "../assets/Restaurant/Subway.webp";
import SufiRestaurant from "../assets/Restaurant/SufiRestaurant.jpg";
import SweetCream from "../assets/Restaurant/SweetCream.webp";
import TopNotchCafe from "../assets/Restaurant/TopNotchCafe.jpg";
import SpicyTralls from "../assets/Restaurant/SpicyTralls.jpg";
import SuadishBiryani from "../assets/Restaurant/SuadishBiryani.jpg";
import Substation from "../assets/Restaurant/Substation.jpg";
import QuettaChal from "../assets/Restaurant/QuettaChal.webp";
import ChineseArt from "../assets/Restaurant/ChineseArt.webp";
import GreenAndBeens from "../assets/Restaurant/Green&Beens.webp";
import RedFlag from "../assets/Restaurant/RedFlag.webp";
import Pizzaology from "../assets/Restaurant/Pizzaology.webp";
import Riceline from "../assets/Restaurant/Riceline.webp";
import JuiceLand from "../assets/Restaurant/JuiceLand.webp";
import BabesHotChicken from "../assets/Restaurant/BabesHotChicken.webp";
import NajeebSlush from "../assets/Restaurant/NajeebSlush.webp";
import NajeebSpot from "../assets/Restaurant/NajeebSpot.webp";
import PapaJohns from "../assets/Restaurant/PapaJohns.webp";
import WhatAParatha from "../assets/Restaurant/WhatAParatha.webp";
import SabriChaska from "../assets/Restaurant/SabriChaska.webp";
import NewYorkerPizza from "../assets/Restaurant/NewYorkerPizza.webp";
import QuettaAlsaif from "../assets/Restaurant/QuettaAlsaif.webp";

function Article() {

    const cuisinesArray = [
        { name: "Pizza", image: Pizza },
        { name: "Burger", image: Burger },
        { name: "Biryani", image: Biryani },
        { name: "Fast Food", image: FastFood },
        { name: "Ice Cream", image: IceCream },
        { name: "Desserts", image: Desserts },
        { name: "Shawarma", image: Shawarma },
        { name: "Chinese", image: Chinese },
        { name: "Pasta", image: Pasta },
        { name: "Cakes & Bakery", image: CakesBakery },
        { name: "BBQ", image: BBQ },
        { name: "Paratha", image: Paratha },
        { name: "Broast", image: Broast },
        { name: "Samosa", image: Samosa },
        { name: "Karahi Handi", image: KarahiHandi },
        { name: "Pulao", image: Pulao },
        { name: "Thai", image: Thai },
        { name: "Haleem", image: Haleem },
        { name: "Stakes", image: Stakes },
        { name: "Shakes", image: Shakes },
        { name: "SeaFood", image: SeaFood },
        { name: "Nihari", image: Nihari },
        { name: "Tea & Coffe", image: TeaCoffe }
    ];
    const restaurantsArray = [
        { name: "Anatummy", image: Anatummy },
        { name: "Bablooz", image: Bablooz },
        { name: "Binge", image: Binge },
        { name: "Boom Hot n Spice", image: BoomHotnSpice },
        { name: "Broadway", image: Broadway },
        { name: "Broast Hub", image: BroastHub },
        { name: "Bun N Crust", image: BunNCrust },
        { name: "Burger Lab", image: BurgerLab },
        { name: "Butt Karhai", image: ButtKarhai },
        { name: "Churn Station", image: ChurnStation },
        { name: "Daily Dali", image: DailyDali },
        { name: "DoDo Chinese", image: DoDoChinese },
        { name: "Domino", image: Domino },
        { name: "Dream Ville", image: Dreamville },
        { name: "Greeno", image: Greeno },
        { name: "Hot Buns", image: HotBuns },
        { name: "Hot n Chill", image: HotnChill },
        { name: "Jaldi Juice", image: JaldiJuice },
        { name: "Jhaal Chaklan", image: JhaalChaklan },
        { name: "Kalsoon Kitchen", image: KalsoonKitchen },
        { name: "Karachi Naseeb", image: KarachiNaseeb },
        { name: "Karachi Student", image: KarachiStudent },
        { name: "Karahi & Tikka", image: KarahiAndTikka },
        { name: "Khababjees", image: Khababjees },
        { name: "Kitchen Crust", image: KitchenCrust },
        { name: "Layers", image: Layers },
        { name: "McDonalds", image: McDonalds },
        { name: "Mumtaz Karachi", image: MumtazKarachi },
        { name: "Najeeb Pizza", image: NajeebPizza },
        { name: "Nosh Burger", image: NoshBurger },
        { name: "PITA", image: PITA },
        { name: "Quetta Arslan", image: QuettaArslan },
        { name: "Quetta Cafe", image: QuettaCafe },
        { name: "Quetta Tea", image: QuettaTea },
        { name: "Red Apple", image: RedApple },
        { name: "Saddi Sajji", image: SaddiSajji },
        { name: "Sallys", image: Sallys },
        { name: "Savour Foods", image: SavourFoods },
        { name: "Shawarma Ladz", image: ShawarmaLadz },
        { name: "Smash", image: Smash },
        { name: "Soft Swirl", image: SoftSwirl },
        { name: "Subway", image: Subway },
        { name: "Sufi Restaurant", image: SufiRestaurant },
        { name: "Sweet Cream", image: SweetCream },
        { name: "Top Notch Cafe", image: TopNotchCafe },
        { name: "Spicy Tralls", image: SpicyTralls },
        { name: "Suadish Biryani", image: SuadishBiryani },
        { name: "Substation", image: Substation },
        { name: "Quetta Chal", image: QuettaChal },
        { name: "Chinese Art", image: ChineseArt },
        { name: "Green & Beens", image: GreenAndBeens },
        { name: "Red Flag", image: RedFlag },
        { name: "Pizzaology", image: Pizzaology },
        { name: "Riceline", image: Riceline },
        { name: "Juice Land", image: JuiceLand },
        { name: "Babes Hot Chicken", image: BabesHotChicken },
        { name: "Najeeb Slush", image: NajeebSlush },
        { name: "Najeeb Spot", image: NajeebSpot },
        { name: "Papa Johns", image: PapaJohns },
        { name: "What A Paratha", image: WhatAParatha },
        { name: "Sabri Chaska", image: SabriChaska },
        { name: "New Yorker Pizza", image: NewYorkerPizza },
        { name: "Quetta Alsaif", image: QuettaAlsaif }
    ];
    const shuffleRestaurants = (array) => {
        const arr = [...array];
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    };
    const randomRestraunt = shuffleRestaurants(restaurantsArray);
    const newOnRestaurants = randomRestraunt.slice(0, 15);
    const homeChefRestaurants = randomRestraunt.slice(15, 30);
    const pepsiRestaurants = randomRestraunt.slice(30, 45);

    return (

        <article>
            <p className='headings'>Cuisines for you</p>
            <div className='cuisinesBoxes'>

                {cuisinesArray.map((item, index) => (
                    <Cuisines
                        key={index}
                        name={item.name}
                        image={item.image}
                    />
                ))}
            </div>

            <p className='headings'>New on foodpanda</p>
            <div className='newBoxes'>

                {newOnRestaurants.map((item, index) => (
                    <Restaurants
                        key={index}
                        name={item.name}
                        image={item.image}
                    />
                ))}
            </div>

            <p className='headings'>Pepsi kamaaal kravings</p>
            <div className='pepsiBoxes'>
                {pepsiRestaurants.map((item, index) => (
                    <Restaurants
                        key={index}
                        name={item.name}
                        image={item.image}
                    />
                ))}
            </div>

            <p className='headings'>Homechefs - khaas discounts</p>
            <div className='homechefBoxes'>
                {homeChefRestaurants.map((item, index) => (
                    <Restaurants
                        key={index}
                        name={item.name}
                        image={item.image}
                    />
                ))}
            </div>
        </article>
    );
}
export default Article;