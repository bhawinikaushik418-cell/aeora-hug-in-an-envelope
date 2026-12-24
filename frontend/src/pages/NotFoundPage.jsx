import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';

export default function NotFoundPage() {
  return (
    <div className="app-shell theme-christmas">
      <Navbar />
      <main className="state-page">
        <div className="state-panel">
          <h1>Page not found</h1>
          <p>This envelope doesn’t seem to live at this address.</p>
          <Link to="/" className="btn-primary">
            Send a Hug in an Envelope
          </Link>
        </div>
      </main>
    </div>
  );
}
