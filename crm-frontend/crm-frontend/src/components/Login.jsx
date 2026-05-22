import { useState } from "react";

function Login({
  setIsLoggedIn,
  setCurrentPage
}) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {

    e.preventDefault();

    const storedUser =
      JSON.parse(localStorage.getItem("crmUser"));

    if (
      storedUser &&
      email === storedUser.email &&
      password === storedUser.password
    ) {

      localStorage.setItem("isLoggedIn", true);

      setIsLoggedIn(true);

    } else {

      alert("Invalid Credentials");
    }
  };

  return (

    <div className="min-h-screen flex justify-center items-center bg-slate-900">

      <div className="bg-white p-10 rounded-2xl shadow-2xl w-[400px]">

        <h1 className="text-4xl font-bold text-center mb-8">
          CRM Login
        </h1>

        <form
          onSubmit={handleLogin}
          className="flex flex-col gap-5"
        >

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="border p-4 rounded-lg"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="border p-4 rounded-lg"
          />

          <button
            className="bg-blue-600 hover:bg-blue-700 transition text-white py-4 rounded-lg text-lg font-semibold"
          >
            Login
          </button>

        </form>

        <div className="flex justify-between mt-5 text-blue-600">

          <button
            onClick={() =>
              setCurrentPage("register")
            }
          >
            Register
          </button>

          <button
            onClick={() =>
              setCurrentPage("forgot")
            }
          >
            Forgot Password?
          </button>

        </div>

      </div>

    </div>
  );
}

export default Login;