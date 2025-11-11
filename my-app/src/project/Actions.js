export const setCurrentUser = (user) =>{
    return {type: 'SET_CURRENT_USER', payload: user}
}
export const addUser = (user) =>{ 
    return {type: 'ADD_USER', payload: user}    
}
export const addCar = (car) =>{
    return {type: 'ADD_CAR', payload: car}
}


export const removeCar = (id) => {
    return { type: 'DELETE_CAR', payload: id };
}


export const updateCarStatus = (carCode, status) => {
    return { type: 'UPDATE_CAR_STATUS', payload: { carCode, status } };
}

export const addRent = (rent) =>{
 return {type: 'ADD_RENT', payload: rent}
}
// export const updateCarreturnPrice = (carcode, Rentcode, price) =>{
//  return {type: 'UPDATE_CAR_RETURN_STATUS', payload: {carcode, Rentcode, price}}
// }
export const addReturn=(returns)=>{
    return {
        type: 'ADD_RETURNS',
        payload: returns
    }
}
export const updateCarPrice = (codecar, pricePerHour,pricePerDay) => {
    return {
        type: 'UPDATE_CAR_PRICE',
        payload: { codecar, pricePerHour, pricePerDay}
    };
};





