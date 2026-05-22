import { useState } from "react";

function Register({ setCurrentPage }) {

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {

    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = (e) => {

    e.preventDefault();

    localStorage.setItem(
      "crmUser",
      JSON.stringify(user)
    );

    alert("Registration Successful");

    setCurrentPage("login");
  };

  return (

    <div className="min-h-screen flex justify-center items-center bg-slate-900">

      <div className="bg-white p-10 rounded-2xl shadow-2xl w-[400px]">

        <h1 className="text-4xl font-bold text-center mb-8">
          Register
        </h1>

        <form
          onSubmit={handleRegister}
          className="flex flex-col gap-5"
        >

          <input
            type="text"
            name="name"
            placeholder="Name"
            value={user.name}
            onChange={handleChange}
            className="border p-4 rounded-lg"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={user.email}
            onChange={handleChange}
            className="border p-4 rounded-lg"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={user.password}
            onChange={handleChange}
            className="border p-4 rounded-lg"
          />

          <button
            className="bg-green-600 hover:bg-green-700 transition text-white py-4 rounded-lg text-lg font-semibold"
          >
            Register
          </button>

        </form>

        <button
          onClick={() =>
            setCurrentPage("login")
          }
          className="mt-5 text-blue-600"
        >
          Back to Login
        </button>

      </div>

    </div>
  );
}

export default Register;