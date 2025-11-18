import React from 'react';
import { Route, Routes } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

import Navbar from './Component/Navbar';
import Home from './Pages/Home';
import Chain from './Pages/Chain';
import Bangle from './Pages/Bangle';
import Anklet from './Pages/Anklet';
import Earings from './Pages/Earings';
import Buynow from './Pages/Buynow';
import Signup from './Pages/Signup';
import Signin from './Pages/Signin';
import Contactus from './Pages/Contactus';
import Faq from './Pages/Faq';
import Footer from './Component/Footer';

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/chain" element={<><Chain /><Footer /></>} />
        <Route path="/bangle" element={<><Bangle /><Footer /></>} />
        <Route path="/anklet" element={<><Anklet /><Footer /></>} />
        <Route path="/earrings" element={<><Earings /><Footer /></>} />
        <Route path="/buynow" element={<><Buynow /><Footer /></>} />
        <Route path="/signup" element={<><Signup /><Footer /></>} />
        <Route path="/signin" element={<><Signin /><Footer /></>} />
        <Route path="/contact" element={<><Contactus /><Footer /></>} />
        <Route path="/faq" element={<><Faq /><Footer /></>} />
      </Routes>
    </div>
  );
}

export default App;
