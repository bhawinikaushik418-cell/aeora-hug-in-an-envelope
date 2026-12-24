import { Link } from 'react-router-dom';
import { Gift } from 'lucide-react';
import { BRAND } from '../config/brand.js';
import Navbar from '../components/Navbar.jsx';
import AmbientEffects from '../components/AmbientEffects.jsx';
import { TopFestiveGarland } from '../components/FestiveDecor.jsx';

export default function NotFoundPage() {
  return (
    <div className="app-shell theme-new-year">
      <AmbientEffects occasion="new_year" />
      <TopFestiveGarland occasion="new_year" />
      <Navbar />
      <main className="state-page">
        <div className="state-panel">
          <div className="sealed-check-emblem">
            <img src={BRAND.assets.butterflyGold} alt="Aeora" />
          </div>
          <h1>Page not found</h1>
          <p>This envelope doesn’t seem to live at this address.</p>
          <Link to="/" className="btn-primary-gold">
            <Gift size={16} />
            <span>Send a Hug in an Envelope</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
