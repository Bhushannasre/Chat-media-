import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import MessagesPage from "./pages/MessagesPage";
import Notifications from "./pages/Notifications";
import AdminLogin from "./pages/AdminLogin";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1 p-6 max-w-6xl mx-auto w-full">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/messages" element={<MessagesPage />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/admin" element={<AdminLogin />} />
              {/* <Route path="Login" element={<LoginPage />} /> */}
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
