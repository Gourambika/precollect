import { Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import AboutUs from "./pages/AboutUs";
import User from "./pages/user";
import Signup from "./pages/signup";
import Admin from "./pages/admin";
import Precollect from "./pages/precollect";
import CampaignAnalytics from "./pages/campaignAnalytics";
import Reports from "./pages/reports";
import Home from "./pages/home";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="login" element={<Login />} />
      <Route path="signup" element={<Signup />} />
      <Route path="user" element={<User />} />
      <Route path="AboutUs" element={<AboutUs />} />
      <Route path="Admin" element={<Admin />} />
      <Route path="precollect" element={<Precollect/>} />
      <Route path="CampaignAnalytics" element={<CampaignAnalytics/>} />
      <Route path="Reports" element={<Reports/>} />
    </Routes>
  );
}

export default App;
