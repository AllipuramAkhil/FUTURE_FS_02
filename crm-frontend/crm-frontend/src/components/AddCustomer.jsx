import axios from "axios";
import { useState } from "react";

function AddCustomer() {

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
  });

  const handleChange = (e) => {

    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:8080/api/customers",
        customer
      );

      alert("Customer Added Successfully");

      setCustomer({
        name: "",
        email: "",
        phone: "",
        company: "",
      });

    } catch (error) {

      alert("Error Adding Customer");
    }
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-md mb-10">

      <h2 className="text-2xl font-bold mb-6">
        Add Customer
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-2 gap-5"
      >

        <input
          type="text"
          name="name"
          placeholder="Customer Name"
          value={customer.name}
          onChange={handleChange}
          className="border p-3 rounded-lg"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={customer.email}
          onChange={handleChange}
          className="border p-3 rounded-lg"
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={customer.phone}
          onChange={handleChange}
          className="border p-3 rounded-lg"
        />

        <input
          type="text"
          name="company"
          placeholder="Company"
          value={customer.company}
          onChange={handleChange}
          className="border p-3 rounded-lg"
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 transition text-white py-3 rounded-lg col-span-2 text-lg font-semibold"
        >
          Add Customer
        </button>

      </form>

    </div>
  );
}

export default AddCustomer;