import './Dashboard.css'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import TestPage from './Test'
function Dashboard(){
     const navigate = useNavigate()
    
    return(
        <>
        <div className="Dashboard-box">
           <img src={assets.travel} alt="" className="image-box"/>
           <input type="text" placeholder='searching something....' className="search-box"></input>
           <button type="submit">Search</button>
           <ul className="Nav-bar">
            <li>home</li>
            <li>assignment</li>
            <li onClick={()=>navigate('/register')}>sign up </li>
            <li>log out</li>
           </ul>
        </div>
        <div>
            <TestPage/>
        </div>
        </>
    )
}
const 
export default Dashboard