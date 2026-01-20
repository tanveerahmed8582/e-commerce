import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import HomePage from "./Pages/HomePage";
import AboutPage from "./Pages/AboutPage";
import FeaturesPage from "./Pages/FeaturesPage";
import ShopPage from "./Pages/ShopPage";
import ProductPage from "./Pages/ProductPage";
import TestimonialPage from "./Pages/TestimonialPage";
import FaqPage from "./Pages/FaqPage";
import ContactUsPage from "./Pages/ContactUsPage";
import Error404Page from "./Pages/Error404Page";
import PrivacyProlicyPage from "./Pages/Policies/PrivacyPolicyPage";
import TermsAndConditions from "./Pages/Policies/TermsAndConditions";
import SignupPage from "./Pages/User/SignupPage";
import LoginPage from "./Pages/User/LoginPage";
import ProfilePage from "./Pages/User/ProfilePage";
import CartPage from "./Pages/User/CartPage";
import CheckoutPage from "./Pages/User/CheckoutPage";
import AdminHomePage from "./Pages/Admin/AdminHomePage";
import AdminMaincategoryPage from "./Pages/Admin/Maincategory/AdminMaincategoryPage";
import AdminCreateMaincategoryPage from "./Pages/Admin/Maincategory/AdminCreateMaincategoryPage";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="testimonial" element={<TestimonialPage />} />
          <Route path="faqs" element={<FaqPage />} />
          <Route path="contactus" element={<ContactUsPage />} />
          <Route path="/*" element={<Error404Page />} />
          <Route path="/privacy-policy" element={<PrivacyProlicyPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/terms-and-conditions"
            element={<TermsAndConditions />}
          />

          {/* User Routes */}
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminHomePage />} />
          <Route
            path="/admin/maincategory"
            element={<AdminMaincategoryPage />}
          />
          <Route
            path="/admin/maincategory/create"
            element={<AdminCreateMaincategoryPage />}
          />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
};
export default App;
