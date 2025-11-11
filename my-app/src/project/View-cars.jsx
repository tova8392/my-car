import React from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import './ViewCars.css';

export const Viewcars = () => {
    const rent = useSelector(store => store.rent);
    const users = useSelector(store => store.users);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const handleBack = () => {
        navigate('/Manager'); 
    };
    return (
        <div>
            <h1>השכרות</h1>
            <table id="customers">
                <thead>
                    <tr>
                        <th>קוד השכרה</th>
                        <th>שם/קוד משכיר</th>
                        <th>קוד רכב</th>
                        <th>תאריך לקיחה</th>
                    </tr>
                </thead>
                <tbody>
                    {rent.map(q => (
                        <tr key={q.rentCode}>
                            <td>{q.rentCode}</td>
                            <td>{users.find(r => r.id === q.userId)?.username || "משתמש"}</td>
                            <td>{q.carCode}</td>
                            <td>{q.rentDate}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <button type="button" className='btn-back' onClick={handleBack}> עמוד ניהול</button>
        </div>
    );
};

//     return (
//         <div className="view-cars">
//             <h1>כל הרכבים</h1>
//             <table>
//                 <thead>
//                     <tr>
                       
//                         <th>שנה</th>
//                         <th>פנוי\</th>
//                         <th>אוטומטי</th>
//                         <th>העיר שבא נמצא הרכב</th>
//                         <th>מחיר לשעה</th>
//                         <th>מחיר ליום</th>
//                         <th>מספר מקומות</th>
//                         <th>מודל</th>
//                         <th>קוד רכב</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {cars.map(car => (
//                         <tr>
//                             <td>{car.yearbook}</td>
//                             <td>{car.isvacant}</td>
//                             <td>{car.AutomaticOrManual}</td>
//                             <td>{car.city}</td>
//                             <td>{car.pricePerHour}</td>
//                             <td>{car.pricePerDay}</td>
//                             <td>{car.Numberofplaces}</td>
//                             <td>{car.modelCode}</td>
//                             <td>{car.codeCars}</td>
//                         </tr>
//                     ))}
//                 </tbody>
//             </table>
//         </div>
//     );
// };

export default Viewcars;