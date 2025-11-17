import React from 'react';
import SignupBox from '../assets/SignupBox.png';
import Deal1 from '../assets/Deal1.png';
import Deal2 from '../assets/Deal2.png';
import Chatbot from './chatbot.jsx';
import Article from './article.jsx';
import './body.css';

function Body() {
    return (
        < main className='bodyMain'>
            <section>
                <div className="searchDiv">
                    <input
                        type="text"
                        placeholder="Search for restaurants, cuisines, and dishes"
                        className="searchBox"
                    />
                </div>

                <div className='signupBox'>
                    <div>
                        <h1>Sign up for free delivery on your first order</h1>
                        <button className='signupBoxBtn'>Sign up</button>
                    </div>
                    <img
                        src={SignupBox}
                        alt='SignupImg'
                        className='SignupImg'
                    />
                </div>

                <p className='headings'>Your Daily deals</p>
                <div className='dealsBoxes'>
                    <img
                        src={Deal1}
                        alt='Deal2'
                        className='dealsImg'
                    />
                    <img
                        src={Deal2}
                        alt='Deal2'
                        className='dealsImg'
                    />
                </div>
            </section>
            <Article />
            <Chatbot />
        </main>
    );
}
export default Body;