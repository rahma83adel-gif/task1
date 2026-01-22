export default function About() {
  return (
   <div className="about d-flex justify-content-center align-items-center text-white p-5" 
     style={{backgroundColor: '#1abc9c', minHeight: '100vh', marginTop: '-4px'}}>
      <div className="container text-center">
        <h2 className="text-uppercase fw-bolder fs-1 mb-3">about component</h2>
        <div className="d-flex align-items-center justify-content-center mb-3">
          <div className="line bg-white me-3" style={{height: '4px', width: '80px'}}></div>
          <i className="fa-solid fa-star"></i>
          <div className="line bg-white ms-3" style={{height: '4px', width: '80px'}}></div>
        </div>
        <div className="row px-5 text-start">
          <div className="col-md-6 ps-md-5">
            <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
          </div>
          <div className="col-md-6 pe-md-5">
            <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
          </div>
        </div>
      </div>
    </div>
  )
}