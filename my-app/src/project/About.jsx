import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { updateCarPrice } from './Actions';
import { useNavigate } from 'react-router';
import swal from'sweetalert';
import './About.css';

export const About = () => {
    const [priceperhour, setPriceperhour] = useState('');
    const [priceperday, setPriceperday] = useState('');
    const [carCode, setCarCode] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handlePriceChange = (event) => {
        setPriceperhour(event.target.value);
    };
    const handlePriceChangeDay = (event) => {
        setPriceperday(event.target.value);
    };

    const handleCarCodeChange = (event) => {
        setCarCode(event.target.value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (carCode && priceperhour&&priceperday) {
            dispatch(updateCarPrice(carCode, priceperhour,priceperday));
            swal('הרכב עודכן', 'הרכב עודכן בהצלחה!', 'success');
        } else {
            swal('שגיאה', 'אנא הזן גם קוד רכב וגם מחיר.', 'error');
        }
    };
    const handleBack = () => {
        navigate('/Manager'); 
    };
    return (
        <div>
        <div>
            <form className="form1" onSubmit={handleSubmit}>
                <h1>בצע עידכון</h1>
                <input 
                    type="text" 
                    value={carCode} 
                    onChange={handleCarCodeChange} 
                    placeholder="הכנס מספר רכב לעידכון" 
                />
                <input 
                    type="text" 
                    value={priceperhour} 
                    onChange={handlePriceChange} 
                    placeholder="  ליום הכנס מחיר" 
                />
                 <input 
                    type="text" 
                    value={priceperday} 
                    onChange={handlePriceChangeDay} 
                    placeholder="  ליום הכנס מחיר" 
                />
                <button type="submit" className='btn'>עדכן</button>
                <button type="button" className='btn-back' onClick={handleBack}> עמוד ניהול</button>
               
            </form>
        </div>
        </div>
    );
};
