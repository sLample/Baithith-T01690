<template>
  <div v-if="employee">
    <h4>{{ employee.fullname }}</h4>

    <p>Chức vụ: {{ employee.position }}</p>
    <p>Phòng ban: {{ employee.dept }}</p>
    <p>Lương: {{ employee.salary }}</p>

    <span
      class="badge"
      :class="employee.status === 'Chính thức'
        ? 'bg-success'
        : 'bg-warning text-dark'"
    >
      {{ employee.status }}
    </span>

    <div class="mt-3">
      <button class="btn btn-primary" @click="approve">
        Cấp phù hiệu
      </button>
    </div>
  </div>

  <div v-else>
    <p>Chọn nhân viên để xem chi tiết</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const props = defineProps({
  employees: Array
})

const emit = defineEmits(['approve'])
const route = useRoute()

const employee = computed(() => {
  return props.employees.find(
    e => e.id === route.params.id
  )
})

function approve() {
  emit('approve', employee.value.fullname)
}
</script>