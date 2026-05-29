// components/Layout.jsx
import Header from './Header';
import Footer from './Footer';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <>
      <Header />
      <main>
        <Outlet />  {/* child routes render here */}
      </main>
      <Footer />
    </>
  );
};

export default Layout;