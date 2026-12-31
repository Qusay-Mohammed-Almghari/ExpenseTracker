import { useState } from "react";
import { nanoid } from 'nanoid';
import { CircleMinus, CirclePlus } from "lucide-react";
import {toast } from 'sonner';

const purchaseTypes = {
  meat: { value: "meat", label: "لحوم" },
  rent: { value: "rent", label: "إيجار" },
  clothing: { value: "clothing", label: "ملابس" },
  transportation: { value: "transportation", label: "مواصلات" },
  food: { value: "food", label: "طعام" },
  bills: { value: "bills", label: "فواتير" },
  other: { value: "other", label: "أخرى" },
};



function TransactionForm({onAddTransaction, selectedOption, setSelectedOption }) {
  const [amount, setAmount] = useState(0.00); 
  const [optionList, setOptionList] = useState(purchaseTypes.meat.value); 

function calculations(e) {
  e.preventDefault();
  const numericAmount = Number(amount);
  if(!numericAmount || numericAmount <= 0){
    toast.warning('الرجاء ادخال مبلغ اكثر من صفر');
    return;
  }

  const newTransaction = {
    id:nanoid(5),
    amount:numericAmount,
    type:selectedOption,
    date:new Date().toLocaleTimeString(),
    purchaseType:selectedOption === 'expense' ? optionList : null,
  }

  onAddTransaction(newTransaction);
  setAmount(0.00);
}
  return (
    <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 font-heading shadow-sm">
      <h2 className="text-lg font-bold text-slate-900">إضافة عملية جديدة</h2>

      <form className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        <div className="min-w-0">
          <label
            htmlFor="amount"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            المبلغ (USD)
          </label>
          <div className="flex h-12 items-center rounded-xl border border-slate-300 px-3 focus-within:border-teal-600 focus-within:ring-2 focus-within:ring-teal-100">
            <span className="text-slate-500">$</span>
            <input
              type="number"
              name="amount"
              id="amount"
              min="0"
              step="0.01"
              placeholder="0.00"
              value={amount}
              className="h-full min-w-0 flex-1 border-0 bg-transparent px-2 text-slate-900 outline-none"
              onChange = {(e)=>{setAmount(e.target.value)}}
            />
          </div>
        </div>

        <fieldset className="min-w-0">
          <legend className="mb-2 text-sm font-medium text-slate-700">
            نوع العملية
          </legend>
          <div className="grid h-12 grid-cols-2 gap-3">
            <label
              className="flex h-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 px-2 text-sm text-slate-700 has-[:checked]:border-emerald-500 has-[:checked]:bg-emerald-50"
            >
              <input
                type="radio"
                name="transactionType"
                id="transactionType"
                value="acquired"
                data-transaction="acquired"
                defaultChecked
                checked={selectedOption === 'acquired'}
                onChange = {(e)=> {setSelectedOption(e.target.value)}}
                className="hidden"
              />
              <CirclePlus
                className="h-5 w-5 text-emerald-600"
                aria-hidden="true"
              />
              <span>مكتسب</span>
            </label>

            <label
              className="flex h-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 px-2 text-sm text-slate-700 has-[:checked]:border-rose-500 has-[:checked]:bg-rose-50"
            >
              <input
                type="radio"
                name="transactionType"
                id="transactionType"
                value="expense"
                data-transaction="expense"
                checked={selectedOption === 'expense'}
                onChange = {(e)=> {setSelectedOption(e.target.value)}}
                className="hidden"
              />
              <CircleMinus
                className="h-5 w-5 text-rose-600"
                aria-hidden="true"
              />
              <span>مصروف</span>
            </label>
          </div>
        </fieldset>

        {selectedOption === 'expense' && (
            <div className="min-w-0">
              <label
                htmlFor="purchaseType"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                تصنيف العملية
              </label>
              <select
                name="purchaseType"
                id="purchaseType"
                className="h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-slate-900 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                value={optionList}
                onChange = {(e)=>{setOptionList(e.target.value)}}
             >
                {Object.values(purchaseTypes).map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
        )}

        <button
          type="submit"
          className="h-12 w-full self-end rounded-xl bg-teal-700 px-5 font-semibold text-white transition-colors hover:bg-teal-800 lg:col-start-4"
          onClick={calculations}>
          إضافة العملية
        </button>
      </form>
    </section>
  );
}

export default TransactionForm;
