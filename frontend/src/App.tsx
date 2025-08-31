import { type JSX } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './components/Navbar';
import ConnectionStatus from './components/ConnectionStatus';
import Welcome from './pages/Welcome';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import PrivateRoute from './components/PrivateRoute';
import DarkModeToggle from './components/DarkModeToggle';
import './App.css';



function App(): JSX.Element {
  return (
    <Router>
      <Navbar />
      <ConnectionStatus />
      <ToastContainer 
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      <div className="container">
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<PrivateRoute />}>
            <Route index element={<Dashboard />} />
          </Route>
          <Route path="/" element={<Welcome />} />
        </Routes>
      </div>
     
      <footer
        style={{
          textAlign: 'center',
          padding: '1.5rem 0',
          background: '#222',
          color: '#fff',
          marginTop: '2rem',
        }}
      >
        <div style={{ marginBottom: '0.5rem' }}>
          <a
            href="https://github.com/satwik"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#fff', margin: '0 10px', textDecoration: 'none' }}
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/satwik"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#fff', margin: '0 10px', textDecoration: 'none' }}
          >
            LinkedIn
          </a>
          <a
            href="https://satwik-portfolio.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#fff', margin: '0 10px', textDecoration: 'none' }}
          >
            Portfolio
          </a>
        </div>
        <div style={{ marginBottom: '0.5rem' }}>
          <span>Made with ❤️ by Satwik</span>
        </div>
        <div>
          <DarkModeToggle />
        </div>
        <div style={{ fontSize: '0.9rem', marginTop: '0.5rem', color: '#aaa' }}>
          &copy; {new Date().getFullYear()} Satwik. All rights reserved.
        </div>
      </footer>

    </Router>
  );
}

export default App;
