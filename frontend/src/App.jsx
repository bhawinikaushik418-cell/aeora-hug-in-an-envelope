import { BrowserRouter, Route, Routes } from 'react-router-dom';
import CreateGiftPage from './pages/CreateGiftPage.jsx';
import ShareGiftPage from './pages/ShareGiftPage.jsx';
import GiftViewPage from './pages/GiftViewPage.jsx';
import SavedGiftsPage from './pages/SavedGiftsPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CreateGiftPage />} />
        <Route path="/share/:id" element={<ShareGiftPage />} />
        <Route path="/g/:id" element={<GiftViewPage />} />
        <Route path="/saved" element={<SavedGiftsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
