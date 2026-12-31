<script setup>
import { computed } from "vue";
  import { Wallet, TriangleAlert } from "lucide-vue-next";

const props = defineProps({
  type: {
    type: String,
    required: true,
  },
  icon: {
    type: [Object, Function],
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  amount: {
    type: Number,
    default: 0,
  },
  iconColor: {
    type: String,
    default: "text-slate-700",
  },
});

const formattedAmount = computed(() => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(props.amount);
});

const hasDebt = computed(() => {
  return props.type === "debt" && props.amount > 0;
});
const currentIcon = computed(()=>{
  return hasDebt.value ? TriangleAlert : props.icon;
})
</script>

<template>
  <article
    class="rounded-2xl border p-5 shadow-sm transition-transform duration-300 ease-in-out hover:-translate-y-1"
    :class="hasDebt ? 'border-red-400 bg-red-100' : 'border-slate-200 bg-white'"
  >
    <div class="flex items-center justify-between gap-2">
      <h2
        class="text-sm font-medium"
        :class="hasDebt ? 'text-red-900' : 'text-slate-500'"
      >
        {{ title }}
      </h2>
      <component
        :is="currentIcon"
        :class="['h-5 w-5', iconColor]"
        aria-hidden="true"
      />
    </div>
    <p
      class="mt-3 text-2xl font-bold"
      :class="hasDebt ? 'text-red-800' : 'text-slate-900'"
    >
      {{ formattedAmount }}
    </p>
  </article>
</template>
