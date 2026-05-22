import { Link } from "react-router-dom";

function Navbar({ setIsLoggedIn }) {

  const handleLogout = () => {

    localStorage.removeItem("isLoggedIn");

    setIsLoggedIn(false);
  };

  return (

    <nav className="bg-blue-600 text-white px-10 py-5 flex justify-between items-center shadow-lg">

      <h1 className="text-4xl font-extrabold tracking-wide">
        Mini CRM
      </h1>

      <div className="flex gap-10 items-center text-lg font-semibold">

        <Link
          to="/"
          className="hover:text-yellow-300 transition"
        >
          Dashboard
        </Link>

        <Link
          to="/customers"
          className="hover:text-yellow-300 transition"
        >
          Customers
        </Link>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 transition px-5 py-2 rounded-lg"
        >
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;