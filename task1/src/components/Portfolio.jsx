import React from 'react';
import img1 from '../assets/images/poert1.png'; 
import img2 from '../assets/images/port2.png';
import img3 from '../assets/images/port3.png';

export default function Portfolio() {
  const myImages = [img1, img2, img3, img1, img2, img3];
  return (
    <div className="portfolio p-5 mt-5">
      <div className="container text-center">
        <h2 className="text-uppercase fw-bolder fs-1 mb-3" style={{ color: '#2c3e50' }}>
          portfolio component
        </h2>
    
        <div className="d-flex align-items-center justify-content-center mb-3">
          <div className="line me-3" style={{ height: '4px', width: '80px', backgroundColor: '#2c3e50' }}></div>
          <i className="fa-solid fa-star" style={{ color: '#2c3e50' }}></i>
          <div className="line ms-3" style={{ height: '4px', width: '80px', backgroundColor: '#2c3e50' }}></div>
        </div>

        <div className="row g-5">
          {myImages.map((pic, index) => (
            <div key={index} className="col-md-4">
              <div className="rounded-3 overflow-hidden position-relative group">
                
                <img src={pic} className="w-100" alt="portfolio-work" />
                <div className="layer position-absolute start-0 top-0 w-100 h-100 d-flex justify-content-center align-items-center">
                  <i className="fa-solid fa-plus fa-6x text-white"></i>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}