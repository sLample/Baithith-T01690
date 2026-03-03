<template>
  <div class="container mt-4">

    <!-- Thông báo -->
    <div v-if="approvedName" class="alert alert-success">
      Đã phê duyệt cấp phù hiệu cho nhân viên: {{ approvedName }}
    </div>

    <div class="row">
      <!-- Cột trái -->
      <div class="col-6">
        <DanhSach
          :employees="employees"
          :selectedId="selectedId"
        />
      </div>

      <!-- Cột phải -->
      <div class="col-6">
        <router-view
          :employees="employees"
          @approve="handleApprove"
        />
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import DanhSach from './components/DanhSach.vue'

const employees = ref([
  { id: "NV01", fullname: "Nguyễn Văn An", position: "Lập trình viên", dept: "IT", salary: "20M", status: "Chính thức" },
  { id: "NV02", fullname: "Trần Thị Bình", position: "Thiết kế", dept: "Design", salary: "18M", status: "Chính thức" },
  { id: "NV03", fullname: "Lê Văn Cường", position: "Kiểm thử", dept: "QC", salary: "15M", status: "Thử việc" },
  { id: "NV04", fullname: "Phạm Minh Đức", position: "Quản lý", dept: "IT", salary: "35M", status: "Chính thức" },
  { id: "NV05", fullname: "Hoàng Thu Thảo", position: "Kế toán", dept: "HR", salary: "16M", status: "Chính thức" },
  { id: "NV06", fullname: "Đỗ Anh Tuấn", position: "Kỹ sư hệ thống", dept: "IT", salary: "25M", status: "Chính thức" },
  { id: "NV07", fullname: "Vũ Hải Yến", position: "Phân tích nghiệp vụ", dept: "Product", salary: "22M", status: "Thử việc" },
  { id: "NV08", fullname: "Bùi Xuân Phát", position: "An ninh mạng", dept: "IT", salary: "28M", status: "Chính thức" },
  { id: "NV09", fullname: "Mai Thanh Hà", position: "Sáng tạo nội dung", dept: "Marketing", salary: "14M", status: "Chính thức" },
  { id: "NV10", fullname: "Ngô Quốc Bảo", position: "Phát triển AI", dept: "AI Lab", salary: "40M", status: "Chính thức" }
])

const approvedName = ref('')
const selectedId = ref('')

function handleApprove(fullname) {
  approvedName.value = fullname
  const emp = employees.value.find(e => e.fullname === fullname)
  selectedId.value = emp?.id
}
</script>