// footer.jsx
import React from 'react';
import './Footer.css';   
import Foo from './img/p.png';
const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-column">
                    <h2>קישורים</h2>
                    <ul>
                        <li><a href="#site-map">מפת האתר</a></li>
                        <li><a href="#car-booking">הזמנת רכב</a></li>
                        <li><a href="#vehicles">הרכבים שלנו</a></li>
                        <li><a href="#cities">ערי פעילות</a></li>
                        <li><a href="#rates">תעריפים</a></li>
                        <li><a href="#reviews">כתבו עלינו</a></li>
                        <li><a href="#contact">צור קשר</a></li>
                        <li><a href="#charity">תוכנית החסד של מיי קאר</a></li>
                    </ul>
                </div>
                <div className="footer-column">
                    <h2>מידע נוסף</h2>
                    <ul>
                        <li><a href="#more-info">מידע נוסף</a></li>
                        <li><a href="#faq">שאלות נפוצות</a></li>
                        <li><a href="#emergency">חיוג במקרה חירום</a></li>
                        <li><a href="#signup">הרשמה לשירות</a></li>
                        <li><a href="#advertising">פניות פרסום ושת"פ</a></li>
                        <li><a href="#android-app">יישומון מיי קאר לאנדרואיד</a></li>
                        <li><a href="#ios-app">יישומון מיי קאר לאייפון</a></li>
                        <li><a href="#terms">תקנון</a></li>
                        <li><a href="#community">מיי קאר מחזירה לקהילה</a></li>
                        <li><a href="#cash-payment">תשלום במזומן</a></li>
                        <li><a href="#accessibility">הצהרת נגישות</a></li>
                    </ul>
                </div>
                <div className="footer-column">
                    <h2>השכרת רכב לפי אזור</h2>
                    <ul>
                        <li><a href="#hourly-car">רכב לפי שעה</a></li>
                        <li><a href="#modiin">השכרת רכב במודיעין עילית</a></li>
                        <li><a href="#jerusalem">השכרת רכב בירושלים</a></li>
                        <li><a href="#bnei-brak">השכרת רכב בבני ברק</a></li>
                        <li><a href="#elad">השכרת רכב באלעד</a></li>
                        <li><a href="#beit-shemesh">השכרת רכב בבית שמש</a></li>
                        <li><a href="#beitar">השכרת רכב בביתר עילית</a></li>
                    </ul>
                </div>
                <div className="footer-image">
                <img src={Foo} className='user-image' />
                </div>
                <div className="footer-bottom">
                <p>© 2024 My Car • Created by etty tovi michal</p>
            </div>
            </div>
        </footer>
    );
};

export default Footer;
