
import { produce } from 'immer'
import { createStore } from 'redux';
const { Password } = require("@mui/icons-material");


const initialState = {
    managerUser: [
        { nameManager: 'etty', tzManager: '215556739', passwordManager: 'etty76802' },
        { nameManager: 'tovy', tzManager: '32784233', passwordManager: 'tovy8392' },

    ],
   users: [
    { id: '123', username: 'etty', tz: '215556739', phone: '0583276802', password: '123', CreditCard: '4580174404628849', validity: '02/85', cvv: '123', typeCode: '1' },
    { id: '000', username: 'טובי', tz: '329212146', phone: '0583268448', password: '8500', CreditCard: '1234567891234567', validity: '02/23', cvv: '000', typeCode: '1' },
    { id: '111', username: 'מיכל', tz: '214661853', phone: '0583241389', password: '8200', CreditCard: '1254896712398451', validity: '02/11', cvv: '111', typeCode: '2' },
],

currentUser: {},
//סוג רכב
cartype: [
    { codeType: "1", DescriptionforColor: 'רכב מסחרי' },
    { codeType: "2", DescriptionforColor: 'רכב 7 מקומות' },
    { codeType: "3", DescriptionforColor: 'רכב משפחתי' },
    { codeType: "4", DescriptionforColor: 'רכב חשמלי' },
    { codeType: "5", DescriptionforColor: 'רכב VIP' },
],

carModels: [
    { modelCode: '1', company: 'טויוטה', model: 'קורולה RUN-X', carCode: '1' },
    { modelCode: '2', company: 'טויוטה', model: 'פריוס פלוס', carCode: '2' },
    { modelCode: '3', company: 'מרצדס', model: 'קומפאס', carCode: '3' },
    { modelCode: '4', company: 'סובארו', model: 'אברכים', carCode: '4' },
    { modelCode: '5', company: 'אאודי', model: 'Q3', carCode: '5' },
    { modelCode: '6', company: 'טסלה', model: 'y', carCode: '1' },
    { modelCode: '7', company: 'קיה', model: 'ספורטאז', carCode: '2' },
    { modelCode: '8', company: 'מאזדה', model: '5', carCode: '3' }
],

propulsionType: [
    { propulsionTypeCode: '1', description: 'חשמלי', price: '10' },
    { propulsionTypeCode: '2', description: 'דיזל', price: '20' },
    { propulsionTypeCode: '3', description: 'דלק', price: '5' },
    { propulsionTypeCode: '4', description: 'חשמלי', price: '8' },
    { propulsionTypeCode: '5', description: 'היברידי', price: '9' },
    { propulsionTypeCode: '6', description: 'בנזין', price: '7' },
    { propulsionTypeCode: '7', description: 'היברידי חשמלי', price: '11' }
],
 car: [
     { codeCars: "1",codeType: "1", licenseNumber: "12345788", modelCode: "1", Numberofplaces: "5", Image: `${process.env.PUBLIC_URL}/img/1.webp`, yearbook: "2020", AutomaticOrManual: true, DriveTypeCode: "1", pricePerHour: "50",pricePerDay:"300", ConsumptionPerKilometer: "2", Street: "תמיר", city: "לוד", isvacant: "true" },
     { codeCars: "2",codeType: "2", licenseNumber: "12345788", modelCode: "2", Numberofplaces: "5", Image: `${process.env.PUBLIC_URL}/img/2.webp`, yearbook: "2020", AutomaticOrManual: true, DriveTypeCode: "111", pricePerHour: "12",pricePerDay:"400" ,ConsumptionPerKilometer: "1", Street: "vinograd", city: "ירושלים", isvacant: "true" },
    { codeCars: "3",codeType: "3", licenseNumber: "12345788", modelCode: "3", Numberofplaces: "5", Image: `${process.env.PUBLIC_URL}/img/3.webp`, yearbook: "2020", AutomaticOrManual: true, DriveTypeCode: "111", pricePerHour: "12",pricePerDay:"250", ConsumptionPerKilometer: "1", Street: "vinograd", city: "ירושלים", isvacant: "true" },
    {codeCars: "4", codeType: "4", licenseNumber: "12345788", modelCode: "4", Numberofplaces: "5", Image: `${process.env.PUBLIC_URL}/img/4.webp`, yearbook: "2020", AutomaticOrManual: true, DriveTypeCode: "111", pricePerHour: "12",pricePerDay:"410", ConsumptionPerKilometer: "1", Street: "vinograd", city: "ירושלים", isvacant: "true" },
    {codeCars: "5", codeType: "5", licenseNumber: "12345788", modelCode: "5", Numberofplaces: "5", Image: `${process.env.PUBLIC_URL}/img/4.webp`, yearbook: "2020", AutomaticOrManual: true, DriveTypeCode: "111", pricePerHour: "12",pricePerDay:"410", ConsumptionPerKilometer: "1", Street: "vinograd", city: "ירושלים", isvacant: "true" },
    { codeCars: "6",codeType: "6", licenseNumber: "12345788", modelCode: "1", Numberofplaces: "5", Image: `${process.env.PUBLIC_URL}/img/4.webp`, yearbook: "2020", AutomaticOrManual: true, DriveTypeCode: "111", pricePerHour: "12",pricePerDay:"410", ConsumptionPerKilometer: "1", Street: "vinograd", city: "ירושלים", isvacant: "true" },
    { codeCars: "7",codeType: "7", licenseNumber: "98765432", modelCode: "2", Numberofplaces: "7", Image: `${process.env.PUBLIC_URL}/img/5.webp`, yearbook: "2021", AutomaticOrManual: false, DriveTypeCode: "2", pricePerHour: "60",pricePerDay:"150", ConsumptionPerKilometer: "18", BalanceInLiters: "6", Street: "ישיבה", city: "רמת גן", isvacant: "true" },
    { codeCars: "8",codeType: "8", licenseNumber: "65432198", modelCode: "3", Numberofplaces: "3", Image: `${process.env.PUBLIC_URL}/img/6.webp`, yearbook: "2022", AutomaticOrManual: true, DriveTypeCode: "3", pricePerHour: "40", pricePerDay:"93",ConsumptionPerKilometer: "14", BalanceInLiters: "4", Street: "שדרות", city: "תל אביב", isvacant: "true" },
    { codeCars: "9",codeType: "9", licenseNumber: "11111111", modelCode: "4", Numberofplaces: "4", Image: `${process.env.PUBLIC_URL}/img/7.webp`, yearbook: "2019", AutomaticOrManual: false, DriveTypeCode: "4", pricePerHour: "55", pricePerDay:"760",ConsumptionPerKilometer: "15", BalanceInLiters: "10", Street: "הרצל", city: "חיפה", isvacant: "true" },
    { codeCars: "10",codeType: "10", licenseNumber: "22222222", modelCode: "5", Numberofplaces: "6", Image: `${process.env.PUBLIC_URL}/img/8.webp`, yearbook: "2020", AutomaticOrManual: true, DriveTypeCode: "5", pricePerHour: "65", pricePerDay:"147",ConsumptionPerKilometer: "17", BalanceInLiters: "7", Street: "בן גוריון", city: "באר שבע", isvacant: "true" },
    { codeCars: "11",codeType: "11", licenseNumber: "33333333", modelCode: "1", Numberofplaces: "5", Image: `${process.env.PUBLIC_URL}/img/9.webp`, yearbook: "2021", AutomaticOrManual: false, DriveTypeCode: "6", pricePerHour: "70",pricePerDay:"236", ConsumptionPerKilometer: "19", BalanceInLiters: "8", Street: "חיפה", city: "אשדוד", isvacant: "true" },
    { codeCars: "12",codeType: "12", licenseNumber: "44444444", modelCode: "2", Numberofplaces: "5", Image: `${process.env.PUBLIC_URL}/img/10.webp`, yearbook: "2022", AutomaticOrManual: true, DriveTypeCode: "1", pricePerHour: "75", pricePerDay:"741",ConsumptionPerKilometer: "20", BalanceInLiters: "9", Street: "קינג דויד", city: "אילת", isvacant: "true" },
    { codeCars: "13",codeType: "13", licenseNumber: "55555555", modelCode: "3", Numberofplaces: "4", Image: `${process.env.PUBLIC_URL}/img/11.webp`, yearbook: "2023", AutomaticOrManual: false, DriveTypeCode: "2", pricePerHour: "80",pricePerDay:"20", ConsumptionPerKilometer: "21", BalanceInLiters: "10", Street: "דיזנגוף", city: "נתניה", isvacant: "true" },
   { codeCars: "14",codeType: "9", licenseNumber: "66666666", modelCode: "4", Numberofplaces: "5", Image: `${process.env.PUBLIC_URL}/img/13.webp`, yearbook: "2021", AutomaticOrManual: true, DriveTypeCode: "3", pricePerHour: "55",pricePerDay:"452", ConsumptionPerKilometer: "15", BalanceInLiters: "6", Street: "השומר", city: "הרצליה", isvacant: "true" },
     { codeCars: "15",codeType: "10", licenseNumber: "77777777", modelCode: "5", Numberofplaces: "7", Image: `${process.env.PUBLIC_URL}/img/12.webp`, yearbook: "2020", AutomaticOrManual: false, DriveTypeCode: "4", pricePerHour: "70",pricePerDay:"123",ConsumptionPerKilometer: "15", BalanceInLiters: "6", Street: "השומר", city: "הרצליה", isvacant: "true" },

 ],

    rent: [{ rentCode: '1596', userId: '123', carCode: '1', rentDate: '2022-01', rentTime: '12:00' },
    { rentCode: '28741269', userId: '000', carCode: '2', rentDate: '2022-02', rentTime: '15:00' },
    { rentCode: '3987415', userId: '111', carCode: '3', rentDate: '2022-03', rentTime: '18:00' }],

    returns: [{ rentCode: '   1', returnDate: '2022-01-15', returnTime: '1  hour',isPayment: 'true' },
    { rentCode: ' 2', returnDate: '2022-02-15', returnTime: '1  hour' },
    { rentCode: ' 3', returnDate: '2022-03-15', returnTime: '1  hour' }],
}

// store.js

const reducer = produce((state, action) => {
    switch (action.type) {
        case 'SET_CURRENT_USER':
            state.currentUser = action.payload;
            return;

        case 'ADD_USER':
            state.users.push(action.payload);
            return;

        case 'ADD_CAR':
            state.car.push(action.payload);
            return;

        case 'DELETE_CAR':
            state.car = state.car.filter(car => car.codeCars !== action.payload);
            return;

        case 'UPDATE_CAR_STATUS':
                const { carCode, status } = action.payload;
                // עדכון רק הרכב הספציפי עם carCode
                const currentCar = state.car.find(c => c.codeCars === carCode);
                if (currentCar) {
                    currentCar.isvacant = status;
                }
                return;
    
        case 'ADD_RENT':
            state.rent.push(action.payload);
            return;

        case 'ADD_RETURNS':
            state.returns.push(action.payload);
            return;
            

        case 'UPDATE_CAR_PRICE':
            const { codecar, pricePerHour,pricePerDay } = action.payload;
            const currentCa = state.car.filter(c => c.codeCars === codecar)[0];
            if (currentCa) {
                currentCa.pricePerHour = pricePerHour;
                currentCa.pricePerDay = pricePerDay;
            }
    
            return;
        default:
            break;
    }
}, initialState);

// 4. store
const store = createStore(reducer)
export default store
