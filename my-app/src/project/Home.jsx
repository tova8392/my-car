
import { Link, NavLink } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { addReturn } from "./Actions";
import { useDispatch, useSelector } from 'react-redux'
import React, { useEffect, useState, useRef } from 'react';
import { updateCarStatus } from './Actions';
import Footer from './Footer';
import './Home.css';
import b from './img/איש.gif'
import c from './img/backG.jpg'
import d from './img/picanto.webp'
import e from './img/הזמנת רכב.webp'
import f from './img/מ.webp'
import opp from './img/וידיאו.mp4'
import h from './img/מצטרפים מזמינים ונוסעים.jpg'
import k from './img/home1.png';

export const Home = () => {
    const dis = useDispatch();
    const [itis, setItis] = useState('');
    const navigate = useNavigate();
    const rent = useSelector(state => state.rent)
    const return12 = useSelector(state => state.returns)
    const cars = useSelector(state => state.car)
    const [showHiDiv, setShowHiDiv] = useState(false);
    const currentUser = useSelector(store => store.currentUser);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isReturnModalOpen, setIsReturnModalOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const hImageRef = useRef(null);
     
    useEffect(() => {
        const handleIntersection = (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                } else {
                    setIsVisible(false);
                }
            });
        };

        const observer = new IntersectionObserver(handleIntersection, {
            threshold: 0.05 
        });

        if (hImageRef.current) {
            observer.observe(hImageRef.current);
        }

        return () => {
            if (hImageRef.current) {
                observer.unobserve(hImageRef.current);
            }
        };
    }, []);
    const toggleModal = () => {
        if (currentUser.username) {
          setIsModalOpen(!isModalOpen);
          return1();
        } else {
            Swal.fire({
            text: " .עליך להיות מחובר כדי להחזיר רכב",
            icon: "info"
          });
        }
      };
     

    const return2 = async (e) => {
        const r = rent.filter(x => e == x.rentCode)[0];
        if(!r){ Swal.fire({
            title: 'קוד ההשכרה שגוי',
            text: 'הקוד שלך אינו נכון. אנא נסה שוב',
            icon: 'error',
            confirmButtonText: 'אישור'
        });
         ; return;}
        

        const now = new Date();
        const returnDate = now.toISOString().split('T')[0];
        const returnTime = now.toTimeString().split(' ')[0];
        const rentDate = r.rentDate
        const rentTime = r.rentTime
        const startDateTime = new Date(`${rentDate}T${rentTime}`);
        // יצירת אובייקט תאריך עבור החזרת הרכב
        const endDateTime = new Date(`${returnDate}T${returnTime}`);

        // חישוב ההפרש במילישניות
        const differenceInMilliseconds = endDateTime - startDateTime;

        // המרת ההפרש לשעות
        const differenceInHours = differenceInMilliseconds / (1000 * 60 * 60);
        const currentCarCode = r.carCode;
        const thisCar = cars.filter(x => x.codeCars == currentCarCode)[0]
        const price = thisCar.pricePerHour
        const totalPrice = Math.round(price * differenceInHours);
        const result = await Swal.fire({
            html: "<h3>משתמשים בכרטיס אשראי השמור במערכת?</h3>",
            title: "הסכום לתשלום הוא: " + totalPrice + "₪",
            icon: "question",
            confirmButtonText: "לא",
            cancelButtonText: "כן",
            showCancelButton: true,
            showCloseButton: true,
            customClass: {
                confirmButton: 'swal-button-custom',
                cancelButton: 'swal-button-custom',
                actions: 'swal-actions-custom'
            }
        });

        if (result.isConfirmed) {
            // אם נלחץ על yes, מראה את ה-dib
            navigate('/PaymentForm');

        } else if (result.isDismissed) {
            // אם נלחץ על no, מציג התראה
            Swal.fire('הַצלָחָה', 'העסקה אושרה!', 'הַצלָחָה')
        }

        const newreturn = [{ rentCode: e, returnDate: returnDate, returnTime: differenceInHours }]
    
        dis(addReturn(newreturn))
        dis(updateCarStatus(currentCarCode, 'true'));

    }
    const return1 = async () => {
        const { value: orderNumber } = await Swal.fire({
            title: "הזן מספר הזמנה",
            input: "text",
            inputAttributes: {
                autocapitalize: "off"
            },
            showCancelButton: true,
            confirmButtonText: "אישור",
            cancelButtonText: "ביטול",
            customClass: {
                confirmButton: 'swal-button-custom',
                cancelButton: 'swal-button-custom',
                 actions: 'swal-actions-custom'
            }

        });


        if (!orderNumber ) {
            Swal.fire({
                text: 'עליך להזין מספר הזמנה!',
                icon: 'error',
                timer: 5000,
                timerProgressBar: true,
                showConfirmButton: false
            });

        } else {
            setItis(orderNumber); // עדכן את itis
            return2(orderNumber); //

        }
     };

    const opencar = () => {

        navigate('/Cars');
    }
   
    return (<>

        <div className='a'>
            <img src={b} className='b' alt='Animated character' />
            <div className='a-text'>
                <img src={c} className='c' alt='Background' />
            </div>
            <div className='d'>
                <img src={d} className='d-img' alt='Picanto' />
            </div>
            <div className='e-im'>
                <img onClick={opencar} src={e} className='e-img' alt='Sign up' />
            </div>
            <div className='f-im'>
                <img onClick={toggleModal} src={f} className='f-img' alt='Car reservation' />
            </div>
        </div>
        <div className='movit'>
            <div className='g-vid'>
                <video src={opp} autoPlay loop muted className='vid-imgHome' />
            </div>

        </div>
        <div className='k'>
            <img src={k} alt='Join us' />
        </div>
        {/* התמונה בתחתית הדף */}
        <div className='h'>
            <img src={h} alt='Join us' />
        </div>
        
        <Footer />
    </>
    );
}