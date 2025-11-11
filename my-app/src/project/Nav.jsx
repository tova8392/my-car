import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom'
import './Nave.css'
import { useSelector } from 'react-redux'
import i from './img/איש.png'


export const Nav = () => {

    const user = useSelector(x => x.currentUser)
    const b=user.username
    return <>
    {user.username && <label className='username'>{user.username}</label>}
        <div className='nav'>
            {b && <div className='divnameprofil'>
                <h3 className='letterprofil'>{b.substring(0,1)}</h3></div>} 
           
            <NavLink to={'information'} className='link'>כל מה שצריך לדעת</NavLink>
            <NavLink to={'carForDay'} className='link'>רכב לשעה/יום</NavLink>
            <NavLink to={'cars'} className='link'>הרכבים שלנו</NavLink>
            <NavLink to={'login'} className='link'> התחברות</NavLink>
            <NavLink to={'statements'} className='link'>הצהרת נגישות</NavLink>
            <Link to={'Home'} className='link'>
                    <img src={i} className='user-image' alt="User" />
                </Link>
            {/* <Link to={'logout'} className='link'>התנתקות</Link> */}
        </div>
    
    </>
}
export default Nav;