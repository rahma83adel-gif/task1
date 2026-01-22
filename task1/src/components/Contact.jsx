export default function Contact() {
  return (
    <div className="contact p-5 mt-5">
      <div className="container">
        <h2 className="text-uppercase text-center fw-bolder fs-1 mb-3" style={{color: '#2c3e50'}}>contact section</h2>
        <div className="w-50 mx-auto mt-5">
          <input type="text" placeholder="userName" className="form-control border-0 border-bottom mb-4 p-3" />
          <input type="text" placeholder="userAge" className="form-control border-0 border-bottom mb-4 p-3" />
          <input type="email" placeholder="userEmail" className="form-control border-0 border-bottom mb-4 p-3" />
          <input type="password" placeholder="userPassword" className="form-control border-0 border-bottom mb-4 p-3" />
          <button className="btn text-white" style={{backgroundColor: '#1abc9c'}}>Send Message</button>
        </div>
      </div>
    </div>
  )
}