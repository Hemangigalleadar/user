//import logo from './logo.svg';
import './App.css';
import React from 'react';
//import ReactDOM from 'react-dom/client';

import img1 from './img/sareelogo.jpg';



//import {BrowserRouter} from'react-router-dom';
import { Routes,Route} from'react-router-dom';

import Home from './home.js'; 
import About from './about.js'; 
import Contact from './contact.js'; 
import Help from './help.js'; 
import Blog from './blog.js'; 




function App() {
  return (
    <>
<nav className="bg-white  navbar navbar-expand-sm">
       <div className="container-fluid">
            <img src={img1} className="rounded-circle" height="70px" width="70px" alt=''/>
            <button type="button" className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#demo">
                <span className="navbar-toggler-icon"></span>
            </button>
            <div id="demo" className="collapse navbar-collapse">
                <ul className="navbar-nav ms-auto">
                    <li className="nav-item"><a href="/home" className="nav-link text-dark fs-5 fw-bolder">Home</a></li>
                    <li className="nav-item"><a href="/about" className="nav-link text-dark fs-5 fw-bolder">About</a></li>
                    <li className="nav-item"><a href="/contact" className="nav-link text-dark fs-5 fw-bolder">Contact</a></li>
                    <li className="nav-item"><a href="/help" className="nav-link text-dark fs-5 fw-bolder">Help</a></li>
                    <li className="nav-item"><a href="/blog" className="nav-link text-dark fs-5 fw-bolder">Blog</a></li>

                </ul>
                <div className="d-flex">
                    <input type="text" placeholder="search" className="form-control"/>
                    <button type="button" className=" btn btn-primary">Search</button>
                </div>

            </div>
            
          </div> 
    </nav>
  

  <Routes>
    <Route path='/home' element={<Home/>}></Route>
    <Route path='/about' element={<About/>}></Route>
    <Route path='/contact' element={<Contact/>}></Route>
    <Route path='/help' element={<Help/>}></Route>
    <Route path='/blog' element={<Blog/>}></Route>
  </Routes>




  <footer className="bg-warning text-dark text-center py-3 mt-3 mt-5">
  <h5>Laxmipati Sarees</h5>
  <p className="mb-0">© 2026 All Rights Reserved</p>
  </footer>

    </>

    
  );
}

export default App;
