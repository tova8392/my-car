import i1 from './img/accessibility/1.png';
import i2 from './img/accessibility/2.png';
import i3 from './img/accessibility/3.png';
import Foot from './Footer'
import './Statements.css';

export const Statements = () => {
    return (
        <>
            <img src={i1} alt="pic1" className='image11' />
            <img src={i2} alt="pic2" className='image22' />
            <img src={i3} alt="pic3" className='image33' />
                <Foot />
           
        </>
    );
}