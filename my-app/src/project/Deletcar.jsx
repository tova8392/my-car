// Deletecar.js

import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from'react-router-dom';
import { removeCar } from './Actions';
import swal from 'sweetalert';
import './Deletcar.css'; 

export const Deletecar = () => {
    const [carId, setCarId] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleDelete = () => {
        if (carId) {
            dispatch(removeCar(carId));
            swal('הרכב נמחק', 'הרכב נמחק בהצלחה!', 'success');
        } else {
            swal('שגיאה', 'אנא הזן מספר רכב חוקי.', 'error');
        }
    };
    const handleBack = () => {
        navigate('/Manager'); 
    };

    return (
        <div>
        <div className="deletecar-container">
            <h1>מחק רכב</h1>
            <input 
                type="text" 
                value={carId} 
                onChange={(e) => setCarId(e.target.value)} 
                placeholder="הכנס מספר רכב" 
            />
            <button type="sudmit" className='btn'onClick={handleDelete}>מחק רכב</button>
            <button type="button" className='btn-back' onClick={handleBack}> עמוד ניהול</button>
        </div>
       
        </div>

    );
};

export default Deletecar;
