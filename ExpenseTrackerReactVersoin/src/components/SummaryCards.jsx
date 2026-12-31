import { TriangleExclamationPoint } from "lucide-react";

function SummaryCards({type, icon: Icon, title, amount, iconColor }) {
  const formattedAmount = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);

  const hasDebt = type === "debt" && amount > 0;
  Icon = hasDebt? TriangleExclamationPoint : Icon;
  
  return (
    <article   className={`rounded-2xl border p-5 shadow-sm transition-transform duration-300 ease-in-out hover:-translate-y-1 ${
        hasDebt
          ? "border-red-400 bg-red-100" 
          : "border-slate-200 bg-white" 
      }`}>
      <div className="flex items-center justify-between gap-2">  
        <h2
          className={`text-sm font-medium ${
            hasDebt ? "text-red-900" : "text-slate-500"
          }`}
         >{title}</h2>
        {Icon && (
          <Icon className={`h-5 w-5 ${iconColor}`} aria-hidden="true" />
        )}
      </div>
      <p
        className={`mt-3 text-2xl font-bold ${
          hasDebt ? "text-red-800" : "text-slate-900"
        }`}
      >
        {formattedAmount}
      </p>
    </article>
  );
}

export default SummaryCards;
