import i from './img/אודותינו.mp4'
import i1 from './img/yy.mp4'
import i2 from './img/דגשים.png'
import i4 from './img/i2.gif'
import Foo from './Footer';
import './Information.css'  
export const Information=()=>
{
    return<>
   
   <video src={i} autoPlay loop muted className='vid-img' />
   <div className='image2'>
   <h1 className='text'>  !איך זה עובד? פשוט, נוח וקל</h1>
   <p className='sub-text'>דקה וחצי על איך עושים שימוש נכון ברכבי מיי קאר</p>
   </div> 
   
   <video src={i1} controls loop autoPlay muted  className='vid-medium' />
   
   <div className="image-container">
                <img src={i4} alt="pic" className='image4' /> 
                <img src={i2} alt="pic" className='image1' /> 
                <img src={i4} alt="pic" className='image4' /> 
            </div>
                
            <Foo />
            </>
}