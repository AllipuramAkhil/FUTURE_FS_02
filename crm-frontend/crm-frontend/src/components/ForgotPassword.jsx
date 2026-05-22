import { useState } from "react";

function ForgotPassword({
  setCurrentPage
}) {

  const [email, setEmail] = useState("");

  const handleReset = (e) => {

    e.preventDefault();

    const storedUser =
      JSON.parse(localStorage.getItem("crmUser"));

    if (
      storedUser &&
      storedUser.email === email
    ) {

      alert(
        "Password: " + storedUser.password
      );

    } else {

      alert("Email Not Found");
    }
  };

  return (

    <div className="min-h-screen flex justify-center items-center bg-slate-900">

      <div className="bg-white p-10 rounded-2xl shadow-2xl w-[400px]">

        <h1 className="text-4xl font-bold text-center mb-8">
          Forgot Password
        </h1>

        <form
          onSubmit={handleReset}
          className="flex flex-col gap-5"
        >

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="border p-4 rounded-lg"
          />

          <button
            className="bg-purple-600 hover:bg-purple-700 transition text-white py-4 rounded-lg text-lg font-semibold"
          >
            Recover Password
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

export default ForgotPassword;