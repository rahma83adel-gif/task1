export default function Home() {
  return ( 
    <div className="vh-100 d-flex justify-content-center align-items-center text-white" style={{backgroundColor: '#1abc9c'}}>
      <div className="text-center">
        <img 
          src="https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka" 
          width="250" 
          className="mb-4" 
          alt="avatar" 
        />
        
        <h1 className="fw-bolder text-uppercase fs-1 mb-3">start Framework</h1>
        <div className="d-flex align-items-center justify-content-center mb-3">
          <div className="line bg-white me-3" style={{height: '4px', width: '80px'}}></div>
          <i className="fa-solid fa-star"></i>
          <div className="line bg-white ms-3" style={{height: '4px', width: '80px'}}></div>
        </div>

        <p className="fs-5">Graphic Artist - Web Designer - Illustrator</p>
      </div>
    </div>
  )
}