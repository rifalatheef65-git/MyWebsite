import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/Web";


function About(){

    return(

        <div>

            <Navbar/>

            <Hero
            title="About US"
            description="My Websie is a modern web development compny focused on building responsive,fast and user-friendly websites.We help business grow with professional design and development solutions."
            buttonText="Know more"
            image=""

            />
            <Footer/>

        </div>
    )
}

export default About