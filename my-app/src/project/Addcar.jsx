import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import './Addcar.css';
import swal from 'sweetalert';
import { addCar } from './Actions';
import { useNavigate } from 'react-router';


// פונקציות לאימות פרטי הרכב
const isValidModel = (model) => model.length > 0;
const isValidNumberOfPlaces = (num) => /^\d+$/.test(num);
const isValidPrice = (price) => /^\d+(\.\d{1,2})?$/.test(price);
let imageSrc = '';

export const Addcar = () => {   
    const [image, setImage] = useState(null);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    

    const handleImageChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                imageSrc = reader.result; 
                setImage(reader.result); 
            };
            reader.readAsDataURL(file);
        } else {
            setImage(null);
        }
    };

    const send = (event) => {
        event.preventDefault();
        const formElements = event.target.elements;
        const model = formElements[0].value;
        const numberOfPlaces = formElements[1].value;
        const pricePerHour = formElements[2].value;
        const pricePerDay = formElements[3].value;
        const city = formElements[4].value;

        // אימות פרטי הרכב
        if (!isValidModel(model)) {
            swal('מודל לא תקין', 'שדה המודל לא יכול להיות ריק.', 'error');
            return;
        }
        if (!isValidNumberOfPlaces(numberOfPlaces)) {
            swal('מספר מקומות לא תקין', 'מספר המקומות חייב להיות מספר חוקי.', 'error');
            return;
        }
        if (!isValidPrice(pricePerHour)) {
            swal('מחיר לשעה לא תקין', 'המחיר לשעה חייב להיות מספר חוקי.', 'error');
            return;
        }
        if (!isValidPrice(pricePerDay)) {
            swal('מחיר ליום לא תקין', 'המחיר ליום חייב להיות מספר חוקי.', 'error');
            return;
        }

        const car = {
            codeCars: Date.now().toString(), // משתמשים במזהה ייחודי לפשטות
            modelCode: model,
            Numberofplaces: numberOfPlaces,
            pricePerHour,
            pricePerDay,
            city,
            AutomaticOrManual: true, 
            DriveTypeCode: "1", 
            isvacant: "true", 
            Image: imageSrc
        };

        dispatch(addCar(car));
        swal('הרכב נוסף', 'הרכב נוסף בהצלחה!', 'success');
    };
    const handleBack = () => {
        navigate('/Manager'); 
    };

    
    return (
        <div className="background">
            <div className="wrapper">
                <h1> רכב חדש  </h1>
                <form onSubmit={send}>
                    <div className="input-box">
                        <input type="text" placeholder="סוג רכב" required />
                        <i className='bx bxs-car'></i>
                    </div>

                    <div className="input-box">
                        <input type="text" placeholder="מספר מקומות" required />
                        <i className='bx bxs-seat'></i>
                    </div>

                    <div className="input-box">
                        <input type="text" placeholder="מחיר לשעה" required />
                        <i className='bx bxs-wallet'></i>
                    </div>

                    <div className="input-box">
                        <input type="text" placeholder="מחיר ליום" required />
                        <i className='bx bxs-wallet'></i>
                    </div>

                    <div className="input-box">
                        <input type="text" placeholder="העיר בו נמצא הרכב" required />
                        <i className='bx bxs-city'></i>
                    </div>

                    <div className={`input-box image-upload ${image ? 'has-image' : ''}`}>
                        <input type="file" accept="image/*"  onChange={handleImageChange} />
                        {!image && <span className="label">בחר קובץ</span>}
                        {image && <img src={image} alt="Car" className="image-preview" />}
                    </div>

                    <button type="submit" className='btn'>הוספת הרכב</button>
                </form>
            </div>
            <button type="button" className='btn-back' onClick={handleBack}> עמוד ניהול</button>
        </div>
    );
};

export default Addcar;
