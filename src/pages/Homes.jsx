import FeatureCard from "../components/Features";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/Web";



function Home(){

    return(

        <div>

            <Navbar/>

            <Hero

            title="Welcome To MY Website"
            descriptin="we create modern,responsive and user-friendly websites.
                        Build your online presence with our professonal services "
            buttonText="Get Started"
            image=""
            />

             <h2>our features</h2>

      <div className='our-cards'>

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
           
            <Footer/>

        </div>
    )
}


export default Home