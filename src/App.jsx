import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Login from "@/frontend/page/auth/Login";
import NotFound from "@/frontend/page/errors/NotFound";
import Register from "@/frontend/page/auth/Register";
import ForgotPassword from "@/frontend/page/auth/ForgotPassword";
import { Navigate } from "react-router-dom";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/not-found" element={<NotFound />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Routes>
    </Router>
  );
}

export default App;