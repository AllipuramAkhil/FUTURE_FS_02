import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function AnalyticsChart({ customers }) {

  const data = [];

  const companyCount = {};

  customers.forEach((customer) => {

    if (companyCount[customer.company]) {

      companyCount[customer.company]++;

    } else {

      companyCount[customer.company] = 1;
    }
  });

  for (let company in companyCount) {

    data.push({
      company,
      customers: companyCount[company],
    });
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg mb-10">

      <h2 className="text-2xl font-bold mb-5">
        Company Analytics
      </h2>

      <ResponsiveContainer width="100%" height={300}>

        <BarChart data={data}>

          <XAxis dataKey="company" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="customers"
            fill="#2563eb"
          />

        </BarChart>

      </ResponsiveContainer>

    </div>
  );
}

export default AnalyticsChart;