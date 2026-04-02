import { Routes, Route } from "react-router-dom";
import AuthPage from "./components/auth/AuthPage";


const App = () => {
  return (
    <div className="min-h-screen text-white relative">
      
      <div className="relative z-10 ">
        
        <Routes>
          <Route path="/auth" element={<AuthPage/>} />

          {/* Optional default route */}
          <Route path="/" element={<AuthPage />} />
        </Routes>

      </div>
    </div>
  );
};

export default App;
