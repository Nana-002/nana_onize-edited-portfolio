import './Hero.css'
import profile_img from '../../assets/loggo.png'

const Hero = () => {
    return (
        <div className='hero'>
            <img src={profile_img} alt=''/>
            <h1><span>I'm Saheed Nana O,</span> Frontend Developer </h1>
           <p>I build clean, responsive websites and web applications that bring ideas to life on screen. With a background in graphic design and virtual assistance, I bring both technical precision and an eye for detail to every project from concept to deployment.</p>
            <div className="hero-action">
                <div className="hero-connect"> Connect with me</div>
                <div className="hero-resume">My resume</div>


            </div>

        </div>
    )
}

export default Hero