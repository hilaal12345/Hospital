// import ProductList from "./component/Doctors"

// import Doctors from "./component/Doctors"
import {Routes,Route } from "react-router-dom"
import Footer from "./component/footer"
import Header from "./component/header"
// import Herro from "./component/Herro"
// import Section1 from "./component/section1"
// import Section2 from "./component/Section2"
// import Section3 from "./component/Section3"
// import Section4 from "./component/section4"
import Doctorspage from "./pags/Doctor"
import Home from "./pags/Home"
import About from "./pags/About"
import Contect from "./pags/contect"

function App(){
  return<>
  <Header/>
  {/* <Herro/>
  <Section1/>
  <Section2/>
  <Section3/>
  <Section4/> */}
  
  
  <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/doctor" element={<Doctorspage/>}/>
    <Route path="/About" element={<About/>}/>
    <Route path="/Contact" element={<Contect/>}/>

    

   
  </Routes>
  <Footer/>


 {/* <Doctors/> */}
 
 


  
  
  
  </>
}
export default App