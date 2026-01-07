import { BrowserRouter, Route,Routes, Navigate } from "react-router-dom"
import { Signup } from "./pages/Signup"
import { Signin } from "./pages/Signin"
// import { Appbar } from "./components/Appbar"
import { Dashboard } from "./pages/Dashboard"
import { SendMoney } from "./pages/SendMoney"
import { useAuth } from "./hooks/useAuth"

function ProtectedRoute({ element: Component }){
  useAuth();
  return Component;
}


function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/signup" element={<Signup />}/>
          <Route path="/" element={<Signup />}/>
          <Route path="/signin" element={<Signin />}/>
          <Route path="/dashboard" element={<Dashboard/>} />
          <Route path="/transfer"element={<ProtectedRoute element={<SendMoney/>}/>}/>
        </Routes>
      </BrowserRouter>
      
    </>
  );
}

export default App
