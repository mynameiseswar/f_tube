import { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import PageLoader from './components/PageLoader';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Registration from './pages/Registration';
import ToDo from './pages/ToDo';
import NotFound from './pages/NotFound';
import ProductPage from './pages/Product-page';

function App() {
  return (
    <div className="w-full min-h-screen">
      <Navigation />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Registration />} />
          <Route path="/todo" element={<ToDo />} />
          <Route path="/change-password" element={<div className="p-8"><h1 className="text-2xl font-bold">Change Password</h1><p className="mt-4">Change password page coming soon...</p></div>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </div>
  );
}

export default App;
