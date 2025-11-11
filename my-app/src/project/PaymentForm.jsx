import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import './PaymentForm.css'

const PaymentForm = () => {
  const [formData, setFormData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: '',
  });

  const navigate = useNavigate(); 
  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { cardNumber, expiryDate, cvv, nameOnCard } = formData;
    if (cardNumber && expiryDate && cvv && nameOnCard) {
      Swal.fire('הַצלָחָה', 'העסקה אושרה!', 'הַצלָחָה').then(() => {
        navigate('/Home'); // ניתוב מחדש לדף הבית לאחר סגירת ההודעה
      });
    } else {
      Swal.fire('שגיאה', 'אנא מלא את כל השדות', 'שגיאה');
    }
  };

  return (
    <div className="form-container">
      <div className="card-preview">
        <div className="card-number">{formData.cardNumber}</div>
        <div className="card-expiry">{formData.expiryDate}</div>
        <div className="card-name">{formData.nameOnCard}</div>
      </div>
      <form className="payment-form" onSubmit={handleSubmit}>
        <label htmlFor="cardNumber">מספר כרטיס אשראי</label>
        <input
          type="text"
          id="cardNumber"
          placeholder="XXXX-XXXX-XXXX-XXXX"
          value={formData.cardNumber}
          onChange={handleInputChange}
        />

        <label htmlFor="expiryDate">תוקף</label>
        <input
          type="text"
          id="expiryDate"
          placeholder="MM/YY"
          value={formData.expiryDate}
          onChange={handleInputChange}
        />

        <label htmlFor="cvv">CVV</label>
        <input
          type="text"
          id="cvv"
          placeholder="CVV"
          value={formData.cvv}
          onChange={handleInputChange}
        />

        <label htmlFor="nameOnCard">שם בעל הכרטיס</label>
        <input
          type="text"
          id="nameOnCard"
          placeholder="שם מלא"
          value={formData.nameOnCard}
          onChange={handleInputChange}
        />

        <button type="submit" className="booking-buttonpay">אשר</button>
      </form>
    </div>
  );
};

export default PaymentForm;