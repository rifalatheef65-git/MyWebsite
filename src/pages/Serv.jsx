
import Navbar from "../components/Web";
import Footer from "../components/Footer";

import FeatureCard from "../components/Features";




function Services() {
    return (
        <div>
            <Navbar />

            <div className="services-heading">
                <h3>Our Services</h3>
                <p>
                    We provide high-quality web solutions
                    to help your business grow online.
                </p>
            </div>

        <div className="services-cards">
        <FeatureCard
        i="https://www.pngkey.com/png/detail/313-3131874_blank-laptop-computer-screen-vector-laptop-computer-logo.png"
        h="Fast Performance"
        p="optimized website for large performance"
        
        />

        <FeatureCard
        i="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaQ8UKFbWl0j8bVyBYzHd9BMBLJVulOhnqoacf2sSSgg&s=10"
        h="Responsive Design"
        p="Works Perfectly on mobile and desktop"
        />


        <FeatureCard
        i="https://static.vecteezy.com/system/resources/previews/054/060/642/non_2x/simple-black-and-white-globe-icon-symbolizing-global-communication-international-business-and-worldwide-connectivity-in-a-minimalist-design-vector.jpg"
        h="Modern UI"
        p="clean and professional interface design"
        />


      
       <FeatureCard
        i="https://www.pngkey.com/png/detail/313-3131874_blank-laptop-computer-screen-vector-laptop-computer-logo.png"
        h="Fast Performance"
        p="optimized website for large performance"
        
        />

        <FeatureCard
        i="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaQ8UKFbWl0j8bVyBYzHd9BMBLJVulOhnqoacf2sSSgg&s=10"
        h="Responsive Design"
        p="Works Perfectly on mobile and desktop"
        />


        <FeatureCard
        i="https://static.vecteezy.com/system/resources/previews/054/060/642/non_2x/simple-black-and-white-globe-icon-symbolizing-global-communication-international-business-and-worldwide-connectivity-in-a-minimalist-design-vector.jpg"
        h="Modern UI"
        p="clean and professional interface design"
        />


      </div>
    




           
            <div className="service-footer">
                <h4>Need a custom service?</h4>
                <p>Contact us today for a free consultation.</p>
            </div>

            <Footer />
        </div>
    );
}

export default Services;