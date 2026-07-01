import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import ProjectCategory from './components/ProjectCategory';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="app-container">
        <div className="stars"></div>
        <div className="twinkling"></div>
        
        <Header />
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/category/:categoryId" element={<ProjectCategory />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
