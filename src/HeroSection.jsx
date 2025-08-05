import { Link } from "react-router-dom"
import "./nav.css"
const HeroSection = () => {
    return (
        <>
            <section class className="hero" id="hero">
                <div className="hero-overlay">
                    <div className="hero-content">
                        <h2>
                            Welcome To 5 Star Hotel Home⭐⭐⭐⭐⭐
                        </h2>
                        <p>
                           <em>Experience the luxury💰💵💶 </em>
                        </p>
                        <Link to={'/home/booknow'} className="hero-button">Book Now</Link>
                    </div>
                </div>
            </section>
        </>
    )

}
export default HeroSection