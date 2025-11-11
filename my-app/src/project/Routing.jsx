import { Route, Routes, useRoutes } from "react-router-dom"
import {Addcar} from "./Addcar.jsx"
import { Login } from "./Login"
import { Home } from "./Home"
import { Information } from "./Information.jsx"
import { Cars } from "./Cars"
import {Statements} from "./Statements"
 import {CarForDay} from "./CarForDay"
import {Signup} from "./Signup.jsx"
import { Manager } from "./Manger"
import{Viewcars} from "./View-cars.jsx"
import {Deletecar} from "./Deletcar"
import PaymentForm from "./PaymentForm"
import {About} from "./About.jsx"


export const Routing = () => {

    return <>
        <Routes>
        <Route path="Home" element={<Home></Home>}></Route>
            <Route path="login" element={<Login></Login>}></Route>
            <Route path="information" element={<Information></Information>}></Route>
            <Route path="carForDay" element={<CarForDay></CarForDay>}></Route>
            <Route path="cars" element={<Cars></Cars>}></Route>
            <Route path="Addcar" element={<Addcar></Addcar>}></Route>
             <Route path="statements" element={<Statements></Statements>}></Route>
            <Route path="" element={<Home></Home>}></Route>
            {/* <Route path="/car/:id" element={<CarDetails/>}></Route> */}
            <Route path="signup" element={<Signup></Signup>}></Route>
            <Route path="manager" element={<Manager></Manager>}></Route>
            <Route path="view-cars" element={<Viewcars></Viewcars>}></Route>
            <Route path="deletecar" element={<Deletecar></Deletecar>}></Route>
            <Route path="paymentForm" element={<PaymentForm></PaymentForm>} ></Route>
            <Route path="about" element={<About></About>}></Route>

        </Routes>
    </>

}