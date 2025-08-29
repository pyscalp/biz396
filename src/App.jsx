import { Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

/**
 * App component serves as the main layout wrapper for the application.
 * It renders the Navbar, the current page content via Outlet, and the Footer.
 * @returns {JSX.Element} The main application layout.
 */
function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default App;