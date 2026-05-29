


// App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './Components/Layout';
import Home from './pages/Home';
import About from './pages/About-us';
import SellerLogin from './pages/Seller-login';
import SellerRegister from './pages/Seller-signup';
import ContactUs from './pages/Contact-us';
import Faq from './pages/Seller-faq';
import Login from './pages/Login';
import Register from './pages/Signup';
import PrivacyPolicy from './pages/Privacy-policy';
import CookiePreference from './pages/CookiePreference';
import TermsAndConditions from './pages/Termsandconditions'
import AllShop from './pages/Allshhop';
import ForgotPassword from './pages/ForgotPassword';


function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about-us" element={<About />} />
        <Route path="seller/login" element={<SellerLogin />} />
        <Route path="seller/register" element={<SellerRegister />} />
        <Route path="contact-us" element={<ContactUs />} /> 
        <Route path="faq" element={<Faq />} />
        <Route path="privacy-policy" element={<PrivacyPolicy />} />
        <Route path="cookie-preference" element={<CookiePreference />} />
        <Route path='terms-conditions' element={<TermsAndConditions />} />
        <Route path="shops" element={<AllShop />} /> 
        <Route path="forgot-password" element={<ForgotPassword />} /> 
      </Route>

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

    </Routes>
  );
}

export default App;