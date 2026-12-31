<script setup>
import { CircleMinus, CirclePlus } from "lucide-vue-next";
import {ref} from "vue";
import { nanoid } from 'nanoid';
import { Toaster, toast } from 'vue-sonner';
import 'vue-sonner/style.css';

const purchaseTypes = {
  meat: { value: "meat", label: "لحوم" },
  rent: { value: "rent", label: "إيجار" },
  clothing: { value: "clothing", label: "ملابس" },
  transportation: { value: "transportation", label: "مواصلات" },
  food: { value: "food", label: "طعام" },
  bills: { value: "bills", label: "فواتير" },
  other: { value: "other", label: "أخرى" },
};
const purchaseTypesValue = Object.values(purchaseTypes);

const transactionType = defineModel('transactionType', { type: String, default: 'acquired' });
const addTransaction = defineEmits(['addTransaction']);

const amount = ref(0.00);
const optionList = ref(purchaseTypes.meat.value);




function calculations() {
  
  const numericAmount = Number(amount.value);
  if(!numericAmount || numericAmount <= 0){
    toast.warning('الرجاء ادخال مبلغ اكثر من صفر');

    return;
  }

  const newTransaction = {
    id:nanoid(5),
    amount:numericAmount,
    type:transactionType.value,
    date:new Date().toLocaleTimeString(),
    purchaseType:transactionType.value === 'expense' ? optionList : null,
  }
  addTransaction('addTransaction',newTransaction);
    amount.value = 0.00;
}

</script>

<template>
    <section class="mt-5 rounded-2xl border border-slate-200 bg-white p-5 font-heading shadow-sm">
      <h2 class="text-lg font-bold text-slate-900">إضافة عملية جديدة</h2>

      <form @submit.prevent="calculations"  class="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        <div class="min-w-0">
          <label
            htmlFor="amount"
            class="mb-2 block text-sm font-medium text-slate-700"
            >
            المبلغ (USD)
          </label>
          <div class="flex h-12 items-center rounded-xl border border-slate-300 px-3 focus-within:border-teal-600 focus-within:ring-2 focus-within:ring-teal-100">
            <span class="text-slate-500">$</span>
            <input
            id="amount"
            v-model ="amount"
              type="number"
              name="amount"
              min="0"
              step="0.01"
              placeholder="0.00"
              class="h-full min-w-0 flex-1 border-0 bg-transparent px-2 text-slate-900 outline-none"
            />
          </div>
        </div>

        <fieldset class="min-w-0">
          <legend class="mb-2 text-sm font-medium text-slate-700">
            نوع العملية
          </legend>
          <div class="grid h-12 grid-cols-2 gap-3">
            <label
              class="flex h-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 px-2 text-sm text-slate-700 has-[:checked]:border-emerald-500 has-[:checked]:bg-emerald-50"
            >
              <input
                type="radio"
                name="transactionType"
                v-model="transactionType"
                value="acquired"
                data-transaction="acquired"
                class="hidden"
              />
              <CirclePlus
                class="h-5 w-5 text-emerald-600"
                aria-hidden="true"
              />
              <span>مكتسب</span>
            </label>

            <label
              class="flex h-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 px-2 text-sm text-slate-700 has-[:checked]:border-rose-500 has-[:checked]:bg-rose-50"
            >
              <input
                type="radio"
                name="transactionType"
                v-model="transactionType"
                value="expense"
                data-transaction="expense"
                class="hidden"
              />
              <CircleMinus
                class="h-5 w-5 text-rose-600"
                aria-hidden="true"
              />
              <span>مصروف</span>
            </label>
          </div>
        </fieldset>
            <div v-if="transactionType === 'expense' " class="min-w-0">
              <label
                htmlFor="purchaseType"
                class="mb-2 block text-sm font-medium text-slate-700"
              >
                تصنيف العملية
              </label>
              <select
              v-model="optionList"
                name="purchaseType"
                id="purchaseType"
                class="h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-slate-900 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
             >
             <option v-for="type in purchaseTypesValue" :key="type.value" :value="type.value">
                {{ type.label }}
             </option>
              </select>
            </div>

        <button
          type="submit"
          class="h-12 w-full self-end rounded-xl bg-teal-700 px-5 font-semibold text-white transition-colors hover:bg-teal-800 lg:col-start-4"
          >
          إضافة العملية
        </button>
      </form>
    </section>
</template>