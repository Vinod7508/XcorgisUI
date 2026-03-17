 <template>
  <div class="department-page">
    <div class="header">
      <h1>Departments</h1>
      <button class="btn-primary" @click="openCreateModal">+ New Department</button>
    </div>

    <!-- Table -->
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Additional Info</th>
          <th>Active</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="dept in departments" :key="dept.id">
          <td>{{ dept.id }}</td>
          <td>{{ dept.departmentName }}</td>
          <td>{{ dept.additionalInformation }}</td>
          <td>{{ dept.isActive ? 'Yes' : 'No' }}</td>
          <td>
            <button class="btn-edit" @click="openEditModal(dept)">Edit</button>
            <button class="btn-delete" @click="handleDelete(dept.id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Modal -->
    <div class="modal-overlay" v-if="showModal">
      <div class="modal">
        <h2>{{ isEditing ? 'Edit Department' : 'New Department' }}</h2>

        <label>Department Name</label>
        <input v-model="form.departmentName" type="text" placeholder="Enter name" />

        <label>Additional Information</label>
        <input v-model="form.additionalInformation" type="text" placeholder="Enter info" />

        <label class="checkbox-label">
          <input v-model="form.isActive" type="checkbox" />
          Active
        </label>

        <div class="modal-actions">
          <button class="btn-primary" @click="handleSubmit">
            {{ isEditing ? 'Update' : 'Create' }}
          </button>
          <button class="btn-cancel" @click="closeModal">Cancel</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { Department, CreateDepartmentDto } from '@/interfaces/department'
import {
  getAllDepartments,
  createDepartment,
  updateDepartment,
  deleteDepartment
} from '@/api/department'

const departments = ref<Department[]>([])
const showModal = ref(false)
const isEditing = ref(false)
const selectedId = ref<number | null>(null)

const form = ref<CreateDepartmentDto>({
  departmentName: '',
  additionalInformation: '',
  isActive: true
})

const fetchDepartments = async () => {
  const response = await getAllDepartments()
  departments.value = response.data
}

const openCreateModal = () => {
  isEditing.value = false
  form.value = { departmentName: '', additionalInformation: '', isActive: true }
  showModal.value = true
}

const openEditModal = (dept: Department) => {
  isEditing.value = true
  selectedId.value = dept.id
  form.value = {
    departmentName: dept.departmentName,
    additionalInformation: dept.additionalInformation,
    isActive: dept.isActive
  }
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
}

const handleSubmit = async () => {
  if (isEditing.value && selectedId.value !== null) {
    await updateDepartment(selectedId.value, form.value)
  } else {
    await createDepartment(form.value)
  }
  closeModal()
  fetchDepartments()
}

const handleDelete = async (id: number) => {
  if (confirm('Are you sure you want to delete this department?')) {
    await deleteDepartment(id)
    fetchDepartments()
  }
}

onMounted(() => {
  fetchDepartments()
})
</script>

<style scoped>
.department-page { padding: 2rem; font-family: sans-serif; }
.header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
table { width: 100%; border-collapse: collapse; }
th, td { padding: 0.75rem 1rem; border: 1px solid #ddd; text-align: left; }
th { background: #f4f4f4; }
.btn-primary { background: #4f46e5; color: white; padding: 0.5rem 1rem; border: none; border-radius: 4px; cursor: pointer; }
.btn-edit { background: #f59e0b; color: white; padding: 0.4rem 0.8rem; border: none; border-radius: 4px; cursor: pointer; margin-right: 0.5rem; }
.btn-delete { background: #ef4444; color: white; padding: 0.4rem 0.8rem; border: none; border-radius: 4px; cursor: pointer; }
.btn-cancel { background: #6b7280; color: white; padding: 0.5rem 1rem; border: none; border-radius: 4px; cursor: pointer; }
.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; }
.modal { background: white; padding: 2rem; border-radius: 8px; width: 400px; display: flex; flex-direction: column; gap: 0.75rem; }
.modal input[type="text"] { padding: 0.5rem; border: 1px solid #ddd; border-radius: 4px; width: 100%; }
.modal-actions { display: flex; gap: 1rem; margin-top: 1rem; }
.checkbox-label { display: flex; align-items: center; gap: 0.5rem; }
</style>