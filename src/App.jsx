import React from 'react';
import Header from './components/header.jsx';
import Navbar from './components/navbar.jsx';
import Sidebar from './components/sidebar.jsx';
import Body from './components/body.jsx';
import './App.css';

function App() {
    return (
        <>
            <Header />
            <Navbar />
            <div className='Layout'>
                < Sidebar />
                < Body />
            </div>
        </>
    );
}
export default App;