<template>
  <table class="table table-hover">
    <thead>
      <tr>
        <th>ID</th>
        <th>Họ tên</th>
      </tr>
    </thead>

    <tbody>
      <tr
        v-for="emp in employees"
        :key="emp.id"
        :class="{ 'table-success': emp.id === selectedId }"
        @click="goDetail(emp.id)"
      >
        <td>{{ emp.id }}</td>
        <td>{{ emp.fullname }}</td>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  employees: Array,
  selectedId: String
})

const router = useRouter()

function goDetail(id) {
  router.push(`/employee/${id}`)
}
</script>   