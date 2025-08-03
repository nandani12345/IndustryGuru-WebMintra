import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Index from "../pages/Index";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Index";
import Login from "../pages/Auth/Login";
import SignUp from "../pages/Auth/SignUp";
import Electronic from "../pages/Home/Electronic";
import Industrial from "../pages/Home/Industrial";
import Software from "../pages/Home/Software";
import Contact from "../pages/Auth/Contact";
import Blog from "../pages/Auth/Blog";
import RequestQuote from "../pages/Auth/RequestQuote";
import About from "../pages/Auth/About";
import CartPage from "../pages/Auth/CartPage";


// vendor
import VendorLogin from "../pages/Vendor/VendorLogin";
import VendorSignUp from "../pages/Vendor/SinUp";


const AppRoutes = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<MainLayout />}>
                    <Route index element={<Home />} />
                    <Route element={<Index />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/user/signup" element={<SignUp />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="/electronic" element={<Electronic />} />
                    <Route path="/industrial" element={<Industrial />} />
                    <Route path="/software" element={<Software />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/blog" element={<Blog />} />
                    <Route path="/request-quote" element={<RequestQuote />} />



                    {/* Vendor */}
                    <Route path="/vendor/login" element={<VendorLogin />} />
                    <Route path="/vendor/signup" element={<VendorSignUp />} />

                </Route>
            </Routes>
        </Router>
    );
};

export default AppRoutes;
