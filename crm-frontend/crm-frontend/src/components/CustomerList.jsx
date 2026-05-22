import axios from "axios";
import { useEffect, useState } from "react";

function CustomerList() {

  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {

    fetchCustomers();

  }, []);

  const fetchCustomers = async () => {

    try {

      const response = await axios.get(
        "http://localhost:8080/api/customers"
      );

      setCustomers(response.data);

    } catch (error) {

      alert("Error Fetching Customers");
    }
  };

  const deleteCustomer = async (id) => {

    try {

      await axios.delete(
        `http://localhost:8080/api/customers/${id}`
      );

      alert("Customer Deleted");

      fetchCustomers();

    } catch (error) {

      alert("Error Deleting Customer");
    }
  };

  const editCustomer = async (customer) => {

    const updatedName =
      prompt("Enter New Name", customer.name);

    if (!updatedName) return;

    const updatedCustomer = {
      ...customer,
      name: updatedName,
    };

    try {

      await axios.put(
        `http://localhost:8080/api/customers/${customer.id}`,
        updatedCustomer
      );

      alert("Customer Updated");

      fetchCustomers();

    } catch (error) {

      alert("Error Updating Customer");
    }
  };

  const filteredCustomers = customers.filter((customer) =>

    customer.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white p-8 rounded-xl shadow-md">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-2xl font-bold">
          Customers
        </h2>

        <input
          type="text"
          placeholder="Search Customer"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded-lg"
        />

      </div>

      <table className="w-full overflow-hidden rounded-xl">

        <thead className="bg-blue-600 text-white">

          <tr>

            <th className="p-3">
              Name
            </th>

            <th className="p-3">
              Email
            </th>

            <th className="p-3">
              Phone
            </th>

            <th className="p-3">
              Company
            </th>

            <th className="p-3">
              Actions
            </th>

          </tr>

        </thead>

        <tbody>

          {
            filteredCustomers.map((customer) => (

              <tr
                key={customer.id}
                className="text-center border-b hover:bg-slate-100 transition"
              >

                <td className="p-3">
                  {customer.name}
                </td>

                <td className="p-3">
                  {customer.email}
                </td>

                <td className="p-3">
                  {customer.phone}
                </td>

                <td className="p-3">
                  {customer.company}
                </td>

                <td className="p-3 flex justify-center gap-3">

                  <button
                    onClick={() =>
                      editCustomer(customer)
                    }
                    className="bg-yellow-500 hover:bg-yellow-600 transition text-white px-4 py-2 rounded-lg"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      deleteCustomer(customer.id)
                    }
                    className="bg-red-500 hover:bg-red-600 transition text-white px-4 py-2 rounded-lg"
                  >
                    Delete
                  </button>

                </td>

              </tr>
            ))
          }

        </tbody>

      </table>

    </div>
  );
}

export default CustomerList;