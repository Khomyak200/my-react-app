import React, { useState } from 'react';
import Home from './pages/Home';
import Projects from './pages/Projects';
import UserProfile from './pages/UserProfile';
import Navbar from './components/Navbar';

const App = () => {
    const [currentPage, setCurrentPage] = useState('home');

    const renderPage = () => {
        switch (currentPage) {
            case 'home':
                return <Home />;
            case 'projects':
                return <Projects />;
            case 'profile':
                return <UserProfile />;
            default:
                return <Home />;
        }
    };

    return (
        <div>
            <Navbar setCurrentPage={setCurrentPage} />
            {renderPage()}
        </div>
    );
};

export default App;
