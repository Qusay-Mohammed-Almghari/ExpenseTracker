<script setup>
const props = defineProps({
    items:{
        type:Array,
        default: () => [],
    },
});
</script>


<template>
      <div v-if="items.length === 0" class="mt-5 rounded-2xl border border-slate-200 bg-white p-5 font-heading shadow-sm">
        <p class="text-center text-slate-500">لا توجد معاملات مكتسبة متاحة.</p>
    </div>

     <div v-else class="overflow-x-auto rounded-lg border border-gray-200 shadow-sm mt-5">
                <table class="min-w-full divide-y divide-gray-200 bg-white text-right text-sm">
                    <thead class="bg-gray-50 font-medium text-gray-700">
                    <tr>
                        <th class="px-4 py-3">رقم معرف التحويل</th>
                        <th class="px-4 py-3">المبلغ</th>
                        <th class="px-4 py-3">الوقت</th>
                    </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-200 text-gray-600">
                            <tr v-for="item in items" :key="item.id" class="hover:bg-gray-50">
                                <td class="px-4 py-3 font-medium text-gray-900">{{item.id}}</td>
                                <td class="px-4 py-3">
                                    {{item.amount}} 
                                </td>
                                <td class="px-4 py-3">
                                    {{item.date || "غير محدد"}} 
                                </td>
                            </tr>
                    </tbody>
                </table>
            </div>
       
    
        

</template>