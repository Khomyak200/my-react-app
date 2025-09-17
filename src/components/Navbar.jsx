import React from 'react';

const Navbar = ({ setCurrentPage }) => {
    return (
        <nav>
            <ul style={{ display: 'flex', listStyleType: 'none' }}>
                <li style={{ margin: '0 10px', cursor: 'pointer' }} onClick={() => setCurrentPage('home')}>Главная</li>
                <li style={{ margin: '0 10px', cursor: 'pointer' }} onClick={() => setCurrentPage('projects')}>Проекты</li>
                <li style={{ margin: '0 10px', cursor: 'pointer' }} onClick={() => setCurrentPage('profile')}>Профиль</li>
            </ul>
        </nav>
    );
};

export default Navbar;
