import './About.css'
import profile_img from '../../assets/llogo.png'

const About = () => {
  return (
    <div className='about'>
        <div className="about-title">
            <h1>About Me</h1>
        </div>
        <div className="about-sections">
            <div className="about-left">
                <img src={profile_img} alt=''/>
            </div>
            <div className="about-right">
                <div className="about-para">
                    <h1>Frontend Developer</h1>
                    <p>I'm a frontend developer passionate about turning ideas into functional, visually engaging websites. My background spans graphic design and virtual assistance, giving me a well-rounded approach to every project — from writing clean, maintainable code to ensuring every detail serves the user experience.</p>
                </div>
                <div className="about-skills">
                    <div className="about-skill"><p>HTML & CSS</p><hr style={{width:"50%"}}/></div>
                    <div className="about-skill"><p>React JS</p><hr style={{width:"50%"}}/></div>
                    <div className="about-skill"><p>Javascript</p><hr style={{width:"50%"}}/></div>
                    <div className="about-skill"><p>Next JS</p><hr style={{width:"50%"}}/></div>
                </div>
            </div>
        </div>
        <div className="about-achievements">
            <div className="about-achievement">
                <h1>3+</h1>
                <p>PROJECTS COMPLETED</p>
            </div>
            <div className="about-achievement">
                <h1>2+</h1>
                <p>SKILLS MASTERED</p>
            </div>
            <div className="about-achievement">
                <h1>100%</h1>
                <p>COMMITMENT TO QUALITY</p>
            </div>
        </div>
    </div>
  )
}

export default About