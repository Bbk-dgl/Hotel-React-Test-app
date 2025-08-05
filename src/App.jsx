

import './Nav.css';

import NavBar from "./components/Navbar"
import HeroSection from "./HeroSection";
import Footers from "./components/Footers";
import { useState } from "react";
import Form from "./components/Form";
import RamroFrom from "./components/RamroForm";
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from "./pages/Home";
import About from "./pages/About";
import Rooms from "./pages/Rooms";
import Contacts from "./pages/Contacts";
import PageNotFound from "./pages/PageNotFound";
import Readmore from "./components/Readmore";
import Readmore1 from "./components/Readmore1";
import BookNow from "./components/BookNow";
import Layout from "./Layouts/Layout";
import API from "./pages/API";
import API1 from "./pages/API1";



function App() {

  const topSellingBrands = ["Apple", "Samsung", "Oneplus",]
  const generalBrands = ["Redmi", "oppo",]
  const allBrands = [...topSellingBrands, ...generalBrands]
  console.log(allBrands)
  // const [email, setEmail] = useState('')
  // const emailHander = (e) => {
  //   setEmail(e.target.value)
  // }
  const [feedback, setFeedback] = useState('')
  const [error, setError] = useState('')
  const feedbacHandler = (e) => {
    e.preventDefault()
    if (feedback.length < 10) {
      setError("Your feedback should at least be 10 charaters")
    } else {
      setError('')
      alert("Thank you very much")
    }
  }



  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>

            <Route path="" element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="rooms" element={<Rooms />} />
            <Route path="contact" element={<Contacts />} />
            <Route path="rooms/readmore" element={<Readmore />} />
            <Route path="about/readmore1" element={<Readmore1 />} />
            <Route path="home/booknow" element={<BookNow />} />
            <Route path="api" element={<API/>} />
            <Route path="api1" element={<API1/>} />
            <Route path="*" element={<PageNotFound />} />
          </Route>

        </Routes>
      </BrowserRouter>

      {/* <NavBar />
      <HeroSection />
      <Footers Hotelname="Hotel Home"/>  */}
      {/* <input value={email} onChange={emailHander} placeholder="Enter your email" />
      <h2>Write: {email} </h2>


      {/* <h1 className="text-red-500 underline">Bibek dhungel</h1> */}
      {/* <form onSubmit={feedbacHandler}>
        <samp>Email: </samp>
        <input type="email" placeholder="Enter your email"/>
        <textarea value = {feedback} onChange= {(e)=> setFeedback(e.target.value)} placeholder="Enter your feedback"></textarea>
        {error && <p className = "text-red-500"> {error} </p>}
          
            <button type="Submit"> submit your feedback </button>
            
          
        
      // </form> */}
      {/* <Form> </Form> */}
      {/* <RamroFrom> </RamroFrom> */}
    </>

  )


}

export default App