import LinkICON from '../assets/Icons/11-linkedin.svg' ;
import GitICON from '../assets/Icons/41-github.svg' ;
import MailICON from '../assets/Icons/67-gmail.svg' ;

function nav_sec(){
    return(
        <nav className="site-nav" aria-label="Primary navigation">
            <div className="nav-inner">
                <a className="brand" href="#home" aria-label="Go to home">OF</a>
                <ul className="nav-links">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#experience">Experience</a></li>
                    <li><a href="#projects">Projects</a></li>
                </ul>
                <div className="social-links">
                    <a href="mailto:fesobioreofe@gmail.com" aria-label="Email Oreofeoluwa Fesobi"><img src={MailICON} alt="" /></a>
                    <a href="https://www.linkedin.com/in/oreofeoluwa-fesobi-82382930b/" aria-label="LinkedIn profile"><img src={LinkICON} alt="" /></a>
                    <a href="https://github.com/Astro0re" aria-label="GitHub profile"><img src={GitICON} alt="" /></a>
                </div>
            </div>
        </nav>
    )
};

export default nav_sec;