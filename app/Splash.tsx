import './splash.css'

export default function Splash() {
  return (
    <div className="container">
      <div className='centered-container'>
        <div className="loader">
          <div className="square-1" />
          <div className="square-3" />
          <div className="square-2" />
          <div className="square-4" />
        </div>
        <div className="logo">
          <div className="nintendo">King</div>
          <div className="letters">
            <span>C</span>
            <span>o</span>
            <span>s</span>
            <span>m</span>
            <span>i</span>
            <span>c</span>
          </div>
        </div>
      </div>
    </div>
  )
}