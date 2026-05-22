import axios from "axios";
import { useEffect, useState } from "react";

import AddCustomer from "./AddCustomer";

import AnalyticsChart from "./AnalyticsChart";

function Dashboard() {

  const [customers, setCustomers] = useState([]);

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

      alert("Error Fetching Dashboard Data");
    }
  };

  const totalCustomers = customers.length;

  const uniqueCompanies =
    new Set(
      customers.map(
        (customer) => customer.company
      )
    ).size;

  return (

    <div className="bg-slate-100 min-h-screen p-10">

      <h1 className="text-5xl font-bold mb-10 text-slate-800">
        CRM Dashboard
      </h1>

      {/* Stats Cards */}

      <div className="grid grid-cols-3 gap-6 mb-10">

        <div className="bg-blue-600 text-white p-8 rounded-2xl shadow-lg">

          <h2 className="text-2xl font-bold mb-2">
            Total Customers
          </h2>

          <p className="text-4xl font-bold">
            {totalCustomers}
          </p>

        </div>

        <div className="bg-green-600 text-white p-8 rounded-2xl shadow-lg">

          <h2 className="text-2xl font-bold mb-2">
            Companies
          </h2>

          <p className="text-4xl font-bold">
            {uniqueCompanies}
          </p>

        </div>

        <div className="bg-purple-600 text-white p-8 rounded-2xl shadow-lg">

          <h2 className="text-2xl font-bold mb-2">
            Active Leads
          </h2>

          <p className="text-4xl font-bold">
            {totalCustomers}
          </p>

        </div>

      </div>

      {/* Recent Customers */}

      <div className="bg-white p-6 rounded-2xl shadow-lg mb-10">

        <h2 className="text-2xl font-bold mb-5">
          Recent Customers
        </h2>

        <div className="space-y-4">

          {
            customers
              .slice(-3)
              .reverse()
              .map((customer) => (

                <div
                  key={customer.id}
                  className="flex justify-between items-center border-b pb-3"
                >

                  <div>

                    <h3 className="font-bold text-lg">
                      {customer.name}
                    </h3>

                    <p className="text-gray-500">
                      {customer.email}
                    </p>

                  </div>

                  <div className="text-blue-600 font-semibold">

                    {customer.company}

                  </div>

                </div>
              ))
          }

        </div>

      </div>

      {/* Analytics Chart */}

      <AnalyticsChart customers={customers} />

      {/* Add Customer Form */}

      <AddCustomer />

      {/* Customer Table */}


    </div>
  );
}

export default Dashboard;