import React, { useEffect } from 'react';
import AppRoutes from './routes/Routes';
import AOS from 'aos';
import 'aos/dist/aos.css';


const App = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,     // animation duration
      once: true,        // whether animation should happen only once
      offset: 100,       // offset (in px) from the original trigger point
    });
  }, []);
  return (
    <React.Fragment>
      <AppRoutes />
    </React.Fragment>
  )
}
export default App;