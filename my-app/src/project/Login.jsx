import React, { useState, useEffect } from 'react';
import swal from 'sweetalert';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import './Login.css';
import { useDispatch } from 'react-redux';
import { setCurrentUser } from './Actions';

export const Login = () => {
    const dispatch = useDispatch();
    const users = useSelector(store => store.users);
    const navigate = useNavigate();
    const menager = useSelector(store => store.managerUser);

    const handleLogin = (event) => {
        event.preventDefault();
        const { username, password } = event.target.elements;
        console.log(`${username} ,${password}`);
        const user = {
            password: password.value,
            username: username.value,
        };
        console.log(user);
        console.log(users);

        const m = menager.filter(x => x.nameManager === event.target[0].value && x.passwordManager === event.target[1].value)[0];
        if (m)
            navigate('/manager');
        else {
            const u = users.find(x => x.username === user.username && x.password === user.password);
            console.log(u);
            if (u) {
                dispatch(setCurrentUser(u));
                swal(`שלום ${user.username}`, "ההתחברות בוצעה בהצלחה", "success");
                navigate('/Home');
            } else {
                swal('שגיאה', "פרטי ההתחברות אינם תקינים", "error");
            }
        }
    };

    return (
        <body className="login-page"> 
            <div className="login-container">
                <h1>התחברות</h1>
                <form onSubmit={handleLogin} className='form'>
                    <input type="text" name="username" placeholder="שם מישתמש" />
                    <input type="password" name="password" placeholder="קוד" />
                    <button type="submit">התחברות</button>
                </form>
                <p id='su'>אין לך חשבון <a href="/signup" id='su'>הירשם כאן</a></p>
            </div>
        </body>
    );
};