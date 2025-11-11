import Day from './img/רכב לשעה.mp4';
import './Information.css';

export const CarForDay = () => {
    return (
        <>
          <video src={Day}  loop autoPlay muted  className='day' />
         
        </>
        
    )
}