import React from 'react';

const UserProfile = () => {
    return (
        <div>
            <h1>Страница профиля</h1>
            <p>Это ваша страница профиля.</p>
            {/* Добавьте информацию о пользователе, такие как имя, email и т.д. */}
            <div>
                <h2>Имя: Иван Иванов</h2>
                <p>Email: ivan@example.com</p>
                {/* Можно добавить форму редактирования профиля */}
            </div>
        </div>
    );
};

export default UserProfile;
