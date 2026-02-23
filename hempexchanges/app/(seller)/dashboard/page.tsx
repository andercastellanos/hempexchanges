const STATS = [
  { label: "Total Revenue", value: "$24,860.40" },
  { label: "Orders This Month", value: "142" },
  { label: "Active Products", value: "36" },
  { label: "Store Views", value: "8,947" },
];

const RECENT_ORDERS = [
  {
    orderId: "HE-839412",
    customer: "Adrian P.",
    total: "$78.50",
    status: "pending",
    date: "Feb 22, 2026",
  },
  {
    orderId: "HE-839221",
    customer: "Maya R.",
    total: "$124.00",
    status: "confirmed",
    date: "Feb 22, 2026",
  },
  {
    orderId: "HE-838947",
    customer: "Elliot J.",
    total: "$52.25",
    status: "fulfilled",
    date: "Feb 21, 2026",
  },
  {
    orderId: "HE-838621",
    customer: "Sofia N.",
    total: "$63.10",
    status: "confirmed",
    date: "Feb 20, 2026",
  },
  {
    orderId: "HE-838294",
    customer: "Daniel K.",
    total: "$210.00",
    status: "fulfilled",
    date: "Feb 20, 2026",
  },
] as const;

function getStatusClass(status: (typeof RECENT_ORDERS)[number]["status"]): string {
  if (status === "pending") {
    return "bg-amber-100 text-amber-800 border border-amber-200";
  }

  if (status === "confirmed") {
    return "bg-blue-100 text-blue-800 border border-blue-200";
  }

  return "bg-green-100 text-green-800 border border-green-200";
}

export default function SellerDashboardPage() {
  return (
    <div className="space-y-10">
      <section>
        <h2 className="font-display font-light text-2xl text-stone-800 mb-6">
          Overview
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {STATS.map((stat) => (
            <article
              key={stat.label}
              className="border border-stone-200 bg-[#F5F0E8] p-6"
            >
              <p className="text-xs uppercase tracking-widest text-stone-500 mb-3">
                {stat.label}
              </p>
              <p className="font-display font-light text-3xl text-stone-800">
                {stat.value}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display font-light text-2xl text-stone-800 mb-6">
          Recent Orders
        </h2>
        <div className="border border-stone-200 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse">
            <thead className="bg-[#F5F0E8] border-b border-stone-200">
              <tr>
                <th className="text-left text-xs uppercase tracking-widest text-stone-500 font-medium px-5 py-4">
                  Order ID
                </th>
                <th className="text-left text-xs uppercase tracking-widest text-stone-500 font-medium px-5 py-4">
                  Customer
                </th>
                <th className="text-left text-xs uppercase tracking-widest text-stone-500 font-medium px-5 py-4">
                  Total
                </th>
                <th className="text-left text-xs uppercase tracking-widest text-stone-500 font-medium px-5 py-4">
                  Status
                </th>
                <th className="text-left text-xs uppercase tracking-widest text-stone-500 font-medium px-5 py-4">
                  Date
                </th>
              </tr>
            </thead>
            <tbody>
              {RECENT_ORDERS.map((order) => (
                <tr key={order.orderId} className="border-b border-stone-200">
                  <td className="px-5 py-4 text-sm text-stone-800">{order.orderId}</td>
                  <td className="px-5 py-4 text-sm text-stone-600">{order.customer}</td>
                  <td className="px-5 py-4 text-sm text-[#9E7E3A]">{order.total}</td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex px-3 py-1 text-xs uppercase tracking-widest ${getStatusClass(
                        order.status,
                      )}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-sm text-stone-500">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
