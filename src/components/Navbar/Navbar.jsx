import './Navbar.css'
import { useState, useRef } from 'react'
import logo from '../../assets/logo.png';
import underline from '../../assets/underline.png'
import menu_open from '../../assets/menu_open.svg'
import menu_close from '../../assets/menu_close.svg'

const Navbar = () => {

const [menu, setMenu] = useState("home");
const menuRef = useRef();

const openMenu = () => {
  menuRef.current.style.right = "0";
}
const closeMenu = () => {
  menuRef.current.style.right ="-350px";
}
  return (
    <div className='navbar'>
        <img src={logo} alt="" />
        <img src={menu_open} onClick={openMenu} alt='' className='nav-mob-open'/>
        <ul ref={menuRef} className="nav-menu">
        <img src={menu_close} onClick={closeMenu} alt='' className='nav-mob-close' />           
            <li><a className='anchor-link' href='#home' onClick={() => setMenu("home")}>Home</a>{menu==="home"?<img src={underline} alt=''/>:<></>}</li>
            <li><a className='anchor-link' href='#about' onClick={()=>setMenu("about")}>About Me</a>{menu==="about"?<img src={underline} alt=''/>:<></>}</li>
            <li><a className='anchor-link' href='#services' onClick={()=>setMenu("services")}>Services</a>{menu==="services"?<img src={underline} alt=''/>:<></>}</li>
            <li><a className='anchor-link' href='#work' onClick={()=>setMenu("work")}>Portfolio</a>{menu==="work"?<img src={underline} alt=''/>:<></>}</li>
            <li><a className='anchor-link' href='#Contact' onClick={()=>setMenu("contact")}>Contact</a>{menu==="contact"?<img src={underline} alt=''/>:<></>}</li>
        </ul>
        <div className="nav-connect"><a className='anchor-link' href='#Contact'>Connect With Me </a></div>

    </div>
  )
}

export default Navbar