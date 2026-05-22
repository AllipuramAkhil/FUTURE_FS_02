import CustomerList from "./CustomerList";

function CustomersPage() {

  return (

    <div className="bg-slate-100 min-h-screen p-10">

      <h1 className="text-5xl font-bold mb-10">
        Customers
      </h1>

      <CustomerList />

    </div>
  );
}

export default CustomersPage;