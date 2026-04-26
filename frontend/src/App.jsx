import "./App.css";
import Register from "./pages/Register";
import Login from "./pages/Login";
import { BrowserRouter, Routes, Route } from "react-router";
import Dashboard from "./pages/Dashboard";
import CategoryList from "./pages/Category/categoryList";

// import ProtectedRoutes from "./pages/ProtectedRoutes";
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/"
            element={
              // <ProtectedRoutes>
              <Dashboard />
              // </ProtectedRoutes>
            }
          />
          <Route path="/category" element={<CategoryList />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
