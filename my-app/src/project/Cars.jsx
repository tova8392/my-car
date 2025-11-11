import { useSelector } from "react-redux";
import { useState } from "react";
import { FaSearch } from 'react-icons/fa';
import BasicExample from "./BasicExample";
import './Cars.css'; 

export const Cars = () => {
    
    const temp = useSelector(x => x.car);
    const [cares, setCares] = useState(temp);
    const [selectedCity, setSelectedCity] = useState(''); // מצב לבחירת העיר

    const handleSearch = () => {
        if (selectedCity.trim() === '') {
            setCares(temp); // אם השדה ריק, מציגים את כל הרכבים
        } else {
            setCares(temp.filter(x => x.city === selectedCity)); // סינון לפי העיר שנבחרה
        }
    };

    return (
        <div className="cars-container">
            <div className="search-container">
                <input 
                    type="text" 
                    className="search-input" 
                    placeholder="הכנס עיר" 
                    onChange={(e) => setSelectedCity(e.target.value)} 
                    value={selectedCity}
                />
                <button className="search-button" onClick={handleSearch}>
                    {/* אייקון החיפוש */}
                    <FaSearch /> חפש
                </button>
            </div>
            <div className="card-container">
                {cares.map((item) => (
                    <BasicExample 
                        Image={item.Image} 
                        codeCars={item.codeCars}
                        model={item.modelCode} 
                        pricePerDay={item.pricePerDay} 
                        pricePerHour={item.pricePerHour}
                        city={item.city}
                    />
                ))}
            </div>
        </div>
    );
}
