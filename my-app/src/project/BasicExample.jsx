// BasicExample.js

import React, { useState } from 'react';
import swal from 'sweetalert2';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useDispatch, useSelector } from 'react-redux';
import { updateCarStatus, addRent } from './Actions';
import { FaGasPump, FaBolt } from 'react-icons/fa';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { FaClock } from 'react-icons/fa';
import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import { FaCalendarAlt } from 'react-icons/fa';
import './Cars.css';

function BasicExample(props) {
  const { Image ,codeCars,model,pricePerDay,pricePerHour,city } = props;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dispatch = useDispatch();
  const now = new Date();
  const models = useSelector(store => store.car);
  const modDetails = models.find(x => x.codeCars === codeCars);
  //טבלת הcartype
  const typsCars = useSelector(store => store.cartype);
  //עובר על ה
  const modelss = useSelector(store => store.carModels);
  const modDetailss = modelss.find(x => x.modelCode === props.model);  
   const typeDetailss = useSelector(store => store.cartype.find(x => x.codeType === modDetailss?.carCode));
  const typeDetails = typsCars.find(x => x.codeType === modDetailss?.carCode);
  const currentUser = useSelector(store => store.currentUser);
  const propulsionTypes = useSelector(store => store.propulsionType);
  const propulsionTypeDetails = modDetails
    ? propulsionTypes.find((type) => type.propulsionTypeCode === modDetails.DriveTypeCode)
    : null;

  const propulsionIcon =
    propulsionTypeDetails && propulsionTypeDetails.description === 'דלק' ? (
      <FaGasPump />
    ) : (
      <FaBolt />
    );

  const toggleModal = () => {
    if (currentUser.username) {
      setIsModalOpen(!isModalOpen);
    } else {
      swal.fire({
        text: " .עליך להיות מחובר כדי לראות פרטים נוספים",
        icon: "info"
      });
    }
  };

  const orderCar = () => {
    if (modDetails?.isvacant === 'true') {
      const rentDate = now.toISOString().split('T')[0];
      const rentTime = now.toTimeString().split(' ')[0];
      const newrent = {
        rentCode: Math.floor(100000 + Math.random() * 900000),
        userId: currentUser.password,
        carCode: modDetails?.codeCars,
        rentDate: rentDate,
        rentTime: rentTime
      };
  
      swal.fire({
        icon: "success",
        title: "  מספר הזמנה:" + newrent.rentCode,
        showConfirmButton: true,
        timer: 8000
      });
  
      dispatch(addRent(newrent));
      // עדכון מצב הרכב רק לפי מזהה הייחודי שלו
      dispatch(updateCarStatus(modDetails.codeCars, 'false'));
      toggleModal();
    }
  };
  
// הגדרת צבע הכפתור לפי סוג הרכב
const buttonColor = (() => {
  switch (typeDetailss?.DescriptionforColor) {
    case 'רכב מסחרי':
      return '#ed1566';
    case 'רכב 7 מקומות':
      return '#2fdf84';
    case 'רכב משפחתי' :
      return '#ff9438';
    case 'רכב VIP':
      return '#00ccff';
    case 'רכב חשמלי':
      return '#ff82fb';
    default:
      return '#DAE826';
  }
})();
  return (
    <>
    
    <Card style={{ width: '60rem' ,margin:'1cm 0 0 0'}}>
    <Card.Img className='image' variant="top" src={Image} alt={`${modDetails?.model} image`} />
    <Card.Img className='side-image' variant="top" src={`${process.env.PUBLIC_URL}/img/דלק.webp`} alt='Side view' 
     style={{ marginTop: '-35px' }} 
    />
    <Card.Body>
        <div className='model'>
          
            <p>
    <span style={{ color: 'black', display: 'flex', alignItems: 'center' }}>
        {modDetails?.isvacant === 'true' ? (
            <>
                <FaCheckCircle   />
                <span style={{ paddingLeft: '2px' , paddingRight:'6px' }}>זמינות:</span>
                <span style={{ color: 'green' }}>פנוי</span>
            </>
        ) : (
            <>
               <FaTimesCircle/>
                <span style={{ paddingLeft: '2px' , paddingRight:'6px' }}>זמינות: </span>
                <span style={{ color: 'red' }}>תפוס</span>
            </>
        )}
    </span>
</p>
           
                 <p > <FaCalendarAlt/> מחיר ליום: ₪{pricePerDay}</p>
                 <p> <FaClock/>  מחיר לשעה: ₪{pricePerHour}</p>
                 <p><FaMapMarkerAlt />מערכת WAZE מותקנת ברכב</p>
           
          </div>
          <Button 
            variant="primary" 
            id='n1' 
            onClick={toggleModal} 
            style={{
              backgroundColor: buttonColor,
              color: 'white', // צבע הטקסט
              fontSize: '30px', // גודל הפונט
              fontWeight: 'bold' ,// עיבוי הפונט
              // paddingTop: '5px',
              paddingBottom: '55px', 
            }}
          >
            {typeDetailss?.DescriptionforColor} - {modDetailss?.company} 
          </Button>
    </Card.Body>
</Card>
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <span className="close-button" onClick={toggleModal}>&times;</span>
            <img src={Image} alt={`${modDetails?.model} image`} className="modal-image" />
            <div className="modal-details">
              <h2>{modDetails?.company} {modDetails?.model}</h2>
              <p>מיקום הרכב: {city}</p>
              <p>סוג רכב: {typeDetails?.typeName}</p>
              <p>קוד דגם: {modDetails?.modelCode}</p>
              <p>מספר מקומות: {modDetails?.Numberofplaces}</p>
              <p>צריכת דלק: {modDetails?.ConsumptionPerKilometer} ליטר/ק"מ</p>
              <p>יתרת דלק: {modDetails?.BalanceInLiters} ליטר</p>
              <p>סוג הילוכים: {modDetails?.AutomaticOrManual ? 'אוטומטי' : 'ידני'}</p>
              <p>סוג הנעה: {propulsionIcon} {propulsionTypeDetails ? propulsionTypeDetails.description : 'לא זמין'}</p>
              <Button
                variant="primary"
                onClick={orderCar}
                disabled={modDetails?.isvacant === 'false'}
              >
                {modDetails?.isvacant === 'false' ? 'לא פנוי' : 'להשאלה'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default BasicExample;
