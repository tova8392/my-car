import { Provider } from "react-redux"
import store from "./Stor"
import  {Nav} from "./Nav"
import { Routing } from "./Routing"
import { BrowserRouter } from "react-router-dom"

export const Main = () => {
    return <>
        <Provider store={store}>
            <BrowserRouter>
            <Nav></Nav>
            <Routing></Routing>
            </BrowserRouter>
        </Provider>
    </>
}
