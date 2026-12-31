<script setup>
import {
  Wallet,
  TrendingUp,
  ShoppingBag,
  PiggyBank,
  ScrollText,
} from "lucide-vue-next";
import SummaryCards from "./components/SummaryCards.vue";
import TransactionForm from "./components/TransactionForm.vue";
import TransactionsExpenseTable from "./components/TransactionsExpenseTable.vue";
import TransactionsAcquiredTable from "./components/TransactionsAcquiredTable.vue";
import { ref , watch, computed } from "vue";
import { Toaster, toast } from 'vue-sonner';
import 'vue-sonner/style.css';


const transactionType = ref('acquired');
const acquiredList = ref(JSON.parse(localStorage.getItem("acquiredList")) || []);
const expenseList = ref(JSON.parse(localStorage.getItem("expenseList")) || []);

watch(acquiredList,(newVal)=>{
      localStorage.setItem('acquiredList',JSON.stringify(newVal));
},
  { deep: true }
)
watch(expenseList,(newVal)=>{
      localStorage.setItem('expenseList',JSON.stringify(newVal));
},
  { deep: true }
)
watch(expenseList,(newVal)=>{
      localStorage.setItem('expenseList',JSON.stringify(newVal));
},
  { deep: true }
)

 function handleAddTransaction(newItem) {
    if(transactionType.value === 'acquired'){
        acquiredList.value=[...acquiredList.value, newItem];
         toast.success(`تم تسجيل مبلغ مكتسب بقيمة ${newItem.amount}$`,{
          description:`${newItem.date}`
         })
      }else if(transactionType.value === 'expense'){
        expenseList.value=[...expenseList.value, newItem];
         toast.success(` تم تسجيل مصروف بقيمة ${newItem.amount}$`,{
          description:`${newItem.date}`
         });
      }
  }
 
 function handleDelete(TargetItem) {
  expenseList.value = expenseList.value.filter((item) => item.id !== TargetItem.id );
      toast.info(`تم حذف مصروف بقيمة $${TargetItem.amount}`, {
          classNames: {
          actionButton: "!bg-gray-400 !text-white !rounded-lg !px-3 !py-1.5 !font-semibold hover:!bg-green-800",
  },
          action: {
            label: 'تراجع',
            onClick: () => {
              const restored = [...expenseList.value, TargetItem];
              expenseList.value = restored  ;
            },
          },
});
}

  const totalAcquired =computed(()=>{
   return acquiredList.value.reduce((total, item)=> {return total + parseFloat(item.amount)},0) || 0.00;
  })
  
  const totalExpense =computed(()=>{
    return expenseList.value.reduce((total, item)=> {return total + parseFloat(item.amount)},0) || 0.00;
  })
 
     const remainingAmount =computed(()=>{
       return (totalAcquired.value - totalExpense.value) < 0 ?
                     0 : (totalAcquired.value - totalExpense.value) || 0.00; 
  })
                     
  const totalDebt =computed(()=>{
     return totalExpense.value > totalAcquired.value ? totalExpense.value - totalAcquired.value : 0;
  })

const summaryCards = computed(()=>{
  return [
  {
    type: "acquired",
    icon: TrendingUp,
    title: "إجمالي المبلغ المكتسب",
    amount: totalAcquired.value,
    iconColor: "text-emerald-700",
  },
  {
    type: "expense",
    icon: ShoppingBag,
    title: "إجمالي المصاريف",
    amount: totalExpense.value,
    iconColor: "text-rose-700",
  },
  {
    type: "remaining",
    icon: PiggyBank,
    title: "المبلغ المتبقي",
    amount:remainingAmount.value,
    iconColor: "text-teal-700",
  },
  {
    type: "debt",
    icon: ScrollText,
    title: "إجمالي الديون",
    amount: totalDebt.value,
    iconColor: "text-amber-700",
  },
]});

</script>

<template>
<Toaster richColors closeButton="true" closeButtonPosition="top-left" position="top-right"  :expand="false"/>

  <main class="container mx-auto px-4 py-8 min-h-screen">
    <section id="expenseTracker" class="expenseTracker">
      <div class="expenseTracker-header">
        <h1
          class="expenseTracker-title font-heading flex items-center text-3xl gap-3 mb-2 font-black"
        >
          <span class="bg-teal-100 p-1 rounded-md">
            <Wallet class="w-8 h-8 text-teal-900" />
          </span>
          <span class="neutral-800">متتبع المصاريف والمشتريات</span>
        </h1>
        <p class="expenseTracker-dec font-normal">
          سجّل المبالغ المكتسبة والمشتريات وتابع المبلغ المتبقي والديون.
        </p>
      </div>

      <div
        class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <SummaryCards
          v-for="card in summaryCards"
          :key="card.type"
          :type="card.type"
          :icon="card.icon"
          :title="card.title"
          :amount="card.amount"
          :iconColor="card.iconColor"
        />
      </div>
    
      <TransactionForm
       @addTransaction="handleAddTransaction"
        v-model:transactionType="transactionType" 
         />

      <section
        class="mt-5 rounded-2xl border border-slate-200 bg-white p-5 font-heading shadow-sm"
      >
        <h2 class="text-lg font-bold text-slate-900">سجل المعاملات</h2>
        <div class="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-2">
          <div class="min-w-0">
            <h3 class="mb-2 font-bold text-slate-700">المبالغ المكتسبة</h3>
          <TransactionsAcquiredTable
             :items="acquiredList" />
          </div>
          <div class="min-w-0">
            <h3 class="mb-2 font-bold text-slate-700">المصاريف</h3>
              <TransactionsExpenseTable
             @deleteItem="handleDelete"
             :items="expenseList" />
          </div>
        </div>
      </section>
  
    </section>
  </main>
</template>
