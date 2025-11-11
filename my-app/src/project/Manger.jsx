
import React from 'react';
import { useNavigate } from 'react-router-dom';
 import './Admin.css'; 

export const Manager = () => {
    const navigate = useNavigate();
    const Addcar = () => navigate('/Addcar');
    const Carpage = () => navigate('/about');
    const handleViewCars = () => navigate('/view-cars');
    const Deletecar=() => navigate('/Deletecar');

    return (
        <div className="admin-dashboard">
            <h1>ניהול רכבים </h1>
            <button onClick={handleViewCars}>צפה בהשכרות</button>
            <button onClick={Addcar}>הוסף רכב</button>
            <button onClick={Carpage}>עדכון רכב</button>
            <button onClick={Deletecar}>מחק רכב</button>
        </div>
    );
};

export default Manager;



