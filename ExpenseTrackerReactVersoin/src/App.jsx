import "./App.css";
import {useState} from "react";
import { Toaster ,toast} from "sonner";
import {
  Wallet,
  TrendingUp,
  ShoppingBag,
  PiggyBank,
  ScrollText,

} from "lucide-react";
import SummaryCards from "./components/SummaryCards.jsx";
import TransactionForm from "./components/TransactionForm.jsx";
import TransactionsExpenseTable from "./components/TransactionsExpenseTable.jsx";
import TransactionsAcquiredTable from "./components/TransactionsAcquiredTable.jsx";

function App() {
  const [selectedOption, setSelectedOption] = useState('acquired');
   const StorageAcquiredList = localStorage.getItem('acquiredList') ?
        JSON.parse(localStorage.getItem('acquiredList')) : [];
  
  const StorageExpenseList = localStorage.getItem('expenseList') ?
        JSON.parse(localStorage.getItem('expenseList')) : [];

  const [acquiredList, setAcquiredList] = useState(StorageAcquiredList);
  const [expenseList, setExpenseList] = useState(StorageExpenseList);

  function handleAddTransaction(newItem) {
      
    if(selectedOption === 'acquired'){
        setAcquiredList([...acquiredList, newItem]);
        localStorage.setItem('acquiredList',JSON.stringify([...acquiredList, newItem]));
          toast.success(`تم تسجيل مبلغ مكتسب بقيمة $${newItem.amount}`, {
          description: `${newItem.date}`,
        }); 
            }else if(selectedOption === 'expense'){
        setExpenseList([...expenseList, newItem]);
        localStorage.setItem('expenseList',JSON.stringify([...expenseList, newItem]));
            // toast.info(` `);     
        toast.success(`$${newItem.amount} تم تسجيل مصروف بقيمة `, {
          description: `${newItem.date}`,
        });
           }
  }

  function handleDeleteExpense(TargetItem) {
    const updatedExpenseList = expenseList.filter((item) => item.id !== TargetItem.id);
    setExpenseList(updatedExpenseList);
    localStorage.setItem('expenseList', JSON.stringify(updatedExpenseList));
        toast.info(`تم حذف مصروف بقيمة $${TargetItem.amount}`, {
          classNames: {
    actionButton: "!bg-gray-400 !text-white !rounded-lg !px-3 !py-1.5 !font-semibold hover:!bg-green-800",
  },
          action: {
            label: 'تراجع',
            onClick: () => {
              const restored = [...updatedExpenseList, TargetItem];
              setExpenseList(restored);
              localStorage.setItem('expenseList', JSON.stringify(restored));
            },
          },
});

  }

  const totalAcquired = StorageAcquiredList.reduce((total, item)=> {return total + parseFloat(item.amount)},0) || 0.00;
  const totalExpense = StorageExpenseList.reduce((total, item)=> {return total + parseFloat(item.amount)},0) || 0.00;
  const remainingAmount =  (totalAcquired - totalExpense) < 0 ?
                     0 : (totalAcquired - totalExpense) || 0.00; 
  const totalDebt = totalExpense > totalAcquired ? totalExpense - totalAcquired : 0;


  const summaryCards = [
    {
      type: "acquired",
      icon:TrendingUp,
      title:"إجمالي المبلغ المكتسب",
      amount:totalAcquired,
      iconColor:"text-emerald-700"
  },
  {
      type: "expense",
      icon:ShoppingBag,
      title:"إجمالي المصاريف",
      amount:totalExpense,
      iconColor:"text-rose-700"
  },
  {
      type: "remaining",
      icon:PiggyBank,
      title:"المبلغ المتبقي",
      amount:remainingAmount,
      iconColor:"text-teal-700"
  },
  {
      type: "debt",
      icon:ScrollText,
      title:"إجمالي الديون",
      amount:totalDebt,
      iconColor:"text-amber-700"
  }
]

  return (
    <>
    <Toaster position="top-right" closeButton="true" richColors dir="rtl" expand={false}  />
    
      <main className="container mx-auto px-4 py-8 min-h-screen">
        <section id="expenseTracker" className="expenseTracker">
          <div className="expenseTracker-header">
            <h1 className="expenseTracker-title font-heading flex items-center text-3xl gap-3 mb-2 font-black">
              <span className="bg-teal-100 p-1 rounded-md">
                <Wallet className="w-8 h-8 text-teal-900" />
              </span>
              <span className="neutral-800">متتبع المصاريف والمشتريات</span>
            </h1>
            <p className="expenseTracker-dec font-normal">
              سجّل المبالغ المكتسبة والمشتريات وتابع المبلغ المتبقي والديون.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          { summaryCards.map((card) => {
            return <SummaryCards 
                  key={card.title}
                  type={card.type}
                  icon={card.icon}
                  title={card.title}
                  amount={card.amount}
                  iconColor={card.iconColor} 
              />
           })}
          </div>
          {totalDebt > 0 && (
            <p className = "text-red-500 mt-2 mr-3 font-heading " > لقد تجاوزت المصاريف المبلغ المكتسب بمقدار{ totalDebt}$ </p>
          )}


          <TransactionForm onAddTransaction={handleAddTransaction} selectedOption={selectedOption} setSelectedOption={setSelectedOption} />

          <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 font-heading shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">سجل المعاملات</h2>
            <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-2">
              <div className="min-w-0">
                <h3 className="mb-2 font-bold text-slate-700">المبالغ المكتسبة</h3>
                <TransactionsAcquiredTable items={acquiredList} />
              </div>
              <div className="min-w-0">
                <h3 className="mb-2 font-bold text-slate-700">المصاريف</h3>
                <TransactionsExpenseTable items={expenseList} onDelete={handleDeleteExpense} />
              </div>
            </div>
          </section>
        </section>
      </main>
    </>
  );
}

export default App;
