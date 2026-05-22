import { useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import CustomersPage from "./components/CustomersPage";

import Login from "./components/Login";
import Register from "./components/Register";
import ForgotPassword from "./components/ForgotPassword";

function App() {

  const [isLoggedIn, setIsLoggedIn] =
    useState(
      localStorage.getItem("isLoggedIn") || false
    );

  const [currentPage, setCurrentPage] =
    useState("login");

  return (

    <BrowserRouter>

      {
        isLoggedIn ? (

          <>

            <Navbar
              setIsLoggedIn={setIsLoggedIn}
            />

            <Routes>

              <Route
                path="/"
                element={<Dashboard />}
              />

              <Route
                path="/customers"
                element={<CustomersPage />}
              />

            </Routes>

          </>

        ) : (

          <>
            {
              currentPage === "login" && (

                <Login
                  setIsLoggedIn={setIsLoggedIn}
                  setCurrentPage={setCurrentPage}
                />
              )
            }

            {
              currentPage === "register" && (

                <Register
                  setCurrentPage={setCurrentPage}
                />
              )
            }

            {
              currentPage === "forgot" && (

                <ForgotPassword
                  setCurrentPage={setCurrentPage}
                />
              )
            }
          </>
        )
      }

    </BrowserRouter>
  );
}

export default App;