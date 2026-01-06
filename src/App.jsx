import { Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import Gallery from './components/Gallery';

function App() {
  return (
    <div>
      {/* เมนูบาร์ */}
      <nav className="navbar navbar-dark bg-dark px-3">
         <Link className="navbar-brand" to="/">MyGallery</Link>
         <div>
           <Link className="text-white me-3 text-decoration-none" to="/">Home</Link>
           <Link className="text-white text-decoration-none" to="/gallery">Gallery</Link>
         </div>
      </nav>

      {/* เส้นทาง */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
      </Routes>
    </div>
  );
}
export default App;