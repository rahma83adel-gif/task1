import React from 'react';

export default function Footer() {
  return (
    <>
      <div className="footer text-white p-5" style={{ backgroundColor: '#2c3e50' }}>
        <div className="container py-4">
          <div className="row g-4 text-center">
            <div className="col-md-4">
              <h3 className="fw-bolder mb-3">LOCATION</h3>
              <p>2215 John Daniel Drive</p>
              <p>Clark, MO 65243</p>
            </div>

            <div className="col-md-4">
              <h3 className="fw-bolder mb-3">AROUND THE WEB</h3>
              <div className="icons d-flex justify-content-center gap-2">
                <div className="icon-box">
                  <i className="fa-brands fa-facebook mx-1"></i>
                </div>
                <div className="icon-box">
                  <i className="fa-brands fa-twitter mx-1"></i>
                </div>
                <div className="icon-box">
                  <i className="fa-brands fa-linkedin-in mx-1"></i>
                </div>
                <div className="icon-box">
                  <i className="fa-solid fa-globe mx-1"></i>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <h3 className="fw-bolder mb-3">ABOUT FREELANCER</h3>
              <p>
                Freelance is a free to use, licensed Bootstrap theme created by Route
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="copyright text-white text-center p-4" style={{ backgroundColor: '#1a252f' }}>
        <p className="mb-0">Copyright © Your Website 2021</p>
      </div>
    </>
  );
}