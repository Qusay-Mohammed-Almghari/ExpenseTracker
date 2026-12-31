<script setup>
import {Trash} from "lucide-vue-next";


const props = defineProps({
    items:{
        type:Array,
        default: () => [],
    },
});

const deleteItem = defineEmits(["deleteItem"]);


</script>


<template>

    <div v-if="items.length === 0" class="mt-5 rounded-2xl border border-slate-200 bg-white p-5 font-heading shadow-sm">
        <p class="text-center text-slate-500">لا توجد معاملات مصاريف متاحة.</p>
    </div>
    <div v-else class="overflow-x-auto rounded-lg border border-gray-200 shadow-sm mt-5">
            <table class="min-w-full divide-y divide-gray-200 bg-white text-right text-sm">
                <thead class="bg-gray-50 font-medium text-gray-700">
                <tr>
                    <th class="px-4 py-3">رقم المعرف</th>
                    <th class="px-4 py-3">المبلغ</th>
                    <th class="px-4 py-3">نوع الشراء</th>
                    <th class="px-4 py-3">الوقت</th>
                    <th class="px-4 py-3">الإجراء</th>
                </tr>
                </thead>
                <tbody class="divide-y divide-gray-200 text-gray-600">
                    <tr v-for="item in items" :key="item.id" class="hover:bg-gray-50">
                        <td class="px-4 py-3 font-medium text-gray-900">{{item.id}}</td>
                        <td class="px-4 py-3">
                            {{item.amount}}        
                        </td>
                        <td class="px-4 py-3">
                            {{item.type === 'expense' ? item.purchaseType : 'N/A'}}
                        </td>
                        <td class="px-4 py-3">
                            {{item.date || "غير محدد"}}
                        </td>
                         <td class="px-4 py-3">
                            <button
                                type="button"
                                @click="deleteItem('deleteItem', item)"
                                :aria-label="`حذف ${item.id}`"
                                class="inline-flex items-center px-gutter-sm py-1 rounded text-light-error"
                            >
                                <span data-design-text-token="label-md">
                                    <Trash class="w-4 h-4" />
                                </span>
                            </button>
                        </td>
                    
                    </tr>
                
                </tbody>
            </table>
        </div>

    

</template>