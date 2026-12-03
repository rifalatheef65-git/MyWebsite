
// import { useState } from 'react'


// import img from './assets/hero.png'

// function App() {

//   return(
    
//      <div class="demo">
//      <><h1>Welcome To React</h1>
//      <p>first class of React</p>
//      <button>click me</button></>
//      </div>
//   )

// }

// function product(){

//   return(

//     <div class="card">

//       <div class="des">
//       <img src="" alt="" />

//       <h1>Angga Risky </h1>
//       <p>Senior Product Designer</p>

//       <div class="rat">
//         <h5>24</h5>
//         <p>Kursus</p>

//         <h5>12.5k</h5>
//         <p>Students</p>

//         <h5>4.9</h5>
//         <p>Rating</p>
//       </div>

//       <button class="book">Edit Profile</button>

//       </div>

//       <h2>Kursus Terpopular</h2>


//       <div class="pop">

//         <img src="" alt="" />

//         <h3>Mastering React hooks   <i class="fa-solid fa-arrow-right-long"></i></h3>

//         <p><i class="fa-solid fa-users"></i> 1240 siswa </p>
//       </div>


//         <div class="pop">

//         <img src="" alt="" />

//         <h3>Advanced type script   <i class="fa-solid fa-arrow-right-long"></i></h3>

//         <p><i class="fa-solid fa-users"></i> 1240 siswa </p>
//       </div>


//         <div class="pop">

//         <img src="" alt="" />

//         <h3>UI/UX Design fundamentals   <i class="fa-solid fa-arrow-right-long"></i></h3>

//         <p><i class="fa-solid fa-users"></i> 1240 siswa </p>
//       </div>
      
//     </div>
//   )
// }

// function show(){

//   return(
//     <div>

//       <App/>
//       <product/>

//     </div>
//   )
// }

// function inline(){

//   return(

//     <div class="demo">

//       <h1 style={{textDecoration:'underline'}}>Welcome To React</h1>
//       <p>My First React class</p>
//       <button>Click Me</button>
//       <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZFGC9EvbR0DT8SLUsIy-DIt5w0SPdfz0LxiCbNbZWkw&s=10" alt="" />

//       <img src="/favicon.svg" alt="" />

//       <img src={img} alt="" />


//     </div>
     
//   )
// }









// import Web from './components/Web';

// import Hero  from './components/Hero';

// import Features from './components/Features';

// import Footer from './components/Footer';

// function Webapp(){

//   return(

//     <div>

//       <Web/>
//       <Hero/>
//       <Features/>
//       <Footer/>

//     </div>
//   )
// }


// export default Webapp




// import { useState } from 'react'

// function App(){


//     const[count,setcount]=useState(0)


//     function inc(){

//       setcount(count+1)
//     }

//     function dec(){

//       setcount(count-1)
//     }
  
//     function reset(){

//       setcount(0)
//     }

//     return(

//       <div>

//         <h2>counter:{count}</h2>
//         <button onClick={inc}>Increase</button>
//         <button onClick={dec}>Decrease</button>
//         <button onClick={reset}>Reset</button>
//       </div>
//     )
    
//   }

//   export default App;




    // import React, {useState} from "react";

    // function Appp(){

    //   const[quantity, setQuantity]=useState(1);

  
    //   return(

    //     <div style={{

    //      textAlign:"center",
    //      background:"black",
    //      color:"white",
    //      minHeight:"100vh",
    //      padding:"20px"

    //     }}>


    //      <h2>Product : Laptop</h2>

    //      <h3>price:50000</h3>

    //      <button onClick={()=> setQuantity(quantity-1)}disabled={quantity==1}>-</button>

    //      <span>{quantity}</span>


    //      <button onClick={()=> setQuantity(quantity +1)}>+</button>


    //      <h3>
    //       Total: ${quantity*50000}
    //      </h3>
    //     </div>
    //   )

    // }


    // export default Appp;




    // function Apps(){

    //   const[count,setCount]=useState(0)

    //   return(

    //     <div>

    //       <h2>Counter:{count}</h2>

    //       <button onClick={()=>setCount(count+1)}>Increase</button>

    //       <button onClick={()=>setCount(count-1)}>Decrease</button>

    //       <button onClick={()=>setCount(0)}>Reset</button>
    //     </div>
    //   )
    // }

    // export default Apps



    
    // function Colors(){

    //   const[color,setColor]=useState("white")

    //   return(

    //     <div style={{ background:color,padding:'50px'}}>

    //       <h2>Background color changer</h2>

    //       <button onClick={()=>setColor('Red')}>Red</button>

    //       <button onClick={()=>setColor('Green')}>Green</button>

    //       <button onClick={()=>setColor('Blue')}>Blue</button>
    //     </div>
    //   )
    // }

    // export default Colors

   

    // function FontSize(){

    //   const[size,newSize]=useState(15)

    //   return(

    //    <div>

    //     <h2>Font Size Changer</h2>

    //     <h3 style={{fontSize:size}}> Welcome to Zoople</h3>


    //     <button onClick={() => newSize(size +2)}> Big Font</button>

    //     <button onClick={() => newSize(size -2)}>  Small Font</button>


    //    </div>
    //   )
    // }

    // export default FontSize


    // function Mode(){

    //   const[light,dark]=useState("Grey")


    //   return(
    //     <div style={{ background:light, padding:'50px'}}>

    //       <h2 style={{color:'white'}}>Light Mode</h2>

         

    //       <button onClick={() => dark('Black') }>Theme change</button>
    //     </div>
    //   )
    // }

    //  export default Mode







// function Mode() {

//   const [light, dark] = useState(false);

//   return (
//     <div style={{
//       background: light ? 'black' : 'grey',
//       textAlign:'center'
//     }}>

//       <h2 style={{
//         color: light ? 'white' : 'black'
//       }}>

//         {light ? 'Dark Mode' : 'Light Mode'}
//       </h2>

//       <button onClick={() => dark(!light)}>
//         Change theme
//       </button>

//     </div>
//   );
// }

// export default Mode;




// function Like(){

//   const[like,liked]=useState(false)

//   return(
   

//     <div style={{background:"white",textAlign:'center',alignItems:'center',height:'100vh'}}>

   
//    <h1 style={{color:"black"}}>Like Here</h1>

//     <h2><i class="fa-solid fa-heart" style={{color:like ? "red" : "grey"}}></i></h2>

//     <button onClick={() => liked(true)}>Like</button>

    
//     <button onClick={() => liked(false)}>Dislike</button>

//     </div>
//   )
// }

// export default Like



// function Like(){

//   const[like,liked]=useState(false)

//   return(
   

//     <div style={{background:"white",textAlign:'center',alignItems:'center'}}>

   
//    <h1 style={{color:"black"}}>Like Here</h1>

//    <button onClick={() => liked(!like)}>

//     {like ? '❤️ liked': '🤍 like'}
//    </button>



//    </div>

//   )
// }
// export default Like




import {BrowserRouter,Routes,Route} from "react-router-dom"


import Home from "./pages/Homes";

import About from "./pages/Abt";

import Services from "./pages/Serv";

import Contact from "./pages/Cont";

function App(){

    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/contact" element={<Contact />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App






    
















