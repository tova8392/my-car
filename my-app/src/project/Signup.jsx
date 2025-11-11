import React from 'react';
import { useDispatch, useSelector } from "react-redux";
// import React, { useState, useEffect } from 'react';
import './Signup.css';
import swal from "sweetalert";
import { addUser, setCurrentUser } from "./Actions";
import { useNavigate } from "react-router";
import  { useState, useEffect } from 'react';
import {Nav} from './Nav';
import store from './Stor';
import { Home } from './Home';
// import { useSelector } from 'react-redux';

// פונקציה לבדוק תקינות שם משתמש
const isValidName = (name) => {
    return /^[a-zA-Zא-ת\s]+$/.test(name);
};

// פונקציה לבדוק תקינות תעודת זהות
const isValidID = (tz) => {
    return /^\d{9}$/.test(tz);
};

// פונקציה לבדוק תקינות מספר טלפון
const isValidPhone = (phone) => {
    return /^\d{10}$/.test(phone);
};

// פונקציה לבדוק תקינות סיסמה
const isValidPassword = (password) => {
    return password.length >= 3 && /^[0-9\s]+$/.test(password);
};

// פונקציה לבדוק תקינות מספר כרטיס אשראי
const isValidCreditCardNumber = (num) => {
    const cleaned = num.replace(/\s+/g, ''); // Removing spaces
    if (cleaned.length < 13 || cleaned.length > 19) {
        return false;
    }
    return /^[0-9]+$/.test(cleaned);
};

const isValidvalidity = (validity) => {
    return /^\d{2}\/\d{2}$/.test(validity); // דוגמא לתקנון תאריך, שים לב לתבנית
};

// פונקציה לבדוק תקינות CVV
const isValidCVV = (cvv) => {
    return /^\d{3}$/.test(cvv);
};

export const Signup = () => {
    const users = useSelector(state => state.users);
    const dispatch = useDispatch();
    const navigate = useNavigate(); // לא היה בגרסה הקודמת

    const send = (event) => {
        event.preventDefault();
        const username = event.target[0].value;
        const tz = event.target[1].value;
        const phone = event.target[2].value;
        const password = event.target[3].value;
        const CreditCard = event.target[4].value;
        const validity = event.target[5].value;
        const cvv = event.target[6].value;

        // בדוק תקינות השם
        if (!isValidName(username)) {
            swal('שם לא תקין', 'השם חייב להכיל רק אותיות (אנגלית או עברית) ורווחים.', 'error');
            return;
        }

        // בדוק תקינות תעודת הזהות
        if (!isValidID(tz)) {
            swal('תעודת זהות לא תקינה', 'תעודת הזהות חייבת להכיל בדיוק 9 ספרות.', 'error');
            return;
        }

        // בדוק תקינות מספר הטלפון
        if (!isValidPhone(phone)) {
            swal('מספר טלפון לא תקין', 'מספר הטלפון לא תקין או לא בפורמט הנכון.', 'error');
            return;
        }

        // בדוק תקינות הסיסמה
        if (!isValidPassword(password)) {
            swal('סיסמה לא תקינה', 'הסיסמה חייבת להיות לפחות באורך של 3 תווים', 'error');
            return;
        }

        // בדוק תקינות מספר כרטיס האשראי
        if (!isValidCreditCardNumber(CreditCard)) {
            swal('מספר כרטיס אשראי לא תקין', 'מספר כרטיס האשראי אינו תקין.', 'error');
            return;
        }

        // בדוק תקינות ה-CVV
        if (!isValidCVV(cvv)) {
            swal('CVV לא תקין', 'ה-CVV חייב להיות בדיוק 3 ספרות.', 'error');
            return;
        }

        const user = {
            id:tz, // אם תעבור למערכת מזהה דינמי, שנה את זה בהתאם
            username,
            tz,
            phone,
            password,
            CreditCard,
            validity,
            cvv,
            type: '1'
        };
console.log(user);
console.log('Before dispatch:', store.getState());
dispatch(addUser(user));
dispatch(setCurrentUser(user));
console.log('After dispatch:', store.getState());

        swal(`Hello ${user.username}`, 'Login successfully!', 'success');
        navigate('/Home'); // נווט לתיקיה home ואז ל-Welcome
    };

    return (
        ///
        <body className="signup-page"> {/* הוספת class ייחודי */}
        <div className="backgroundsignup">
        <div className="image-containerrrr left"></div> <div className="wrapperss">
      
   
       
        <div className="background">
            <div className="wrapper">
                <h1 className="signuph1">הרשמה</h1>
                <form onSubmit={send}>
                    <div className="input-boxss">
                        <input type="text" placeholder="שם מישתמש" required />
                        <i className='bx bxs-user'></i>
                    </div>

                    <div className="input-boxss">
                        <input type="text" placeholder="תעודת זהות" required />
                        <i className='bx bxs-lock-alt'></i>
                    </div>

                    <div className="input-boxss">
                        <input type="text" placeholder="פאלפון" required />
                        <i className='bx bxs-lock-alt'></i>
                    </div>

                    <div className="input-boxss">
                        <input type="password" placeholder="קוד" required />
                        <i className='bx bxs-lock-alt'></i>
                    </div>

                    <div className="input-boxss">
                        <input type="text" placeholder=" מספר כרטיס אשראי" required />
                        <i className='bx bxs-lock-alt'></i>
                    </div>

                    <div className="input-boxss">
                        <input type="text" placeholder=" תוקף" required />
                        <i className='bx bxs-lock-alt'></i>
                    </div>

                    <div className="input-boxss">
                        <input type="text" placeholder="CVV" required />
                        <i className='bx bxs-lock-alt'></i>
                    </div>

                    <button type="submit" className="btn">התחברות</button>
                </form>
            </div>
        </div>
        </div>
        <div className="image-containerrrr right"></div> </div>
        </body>
    );
};



export default Signup; 