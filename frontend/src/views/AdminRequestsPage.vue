<template>
  <section class="AdminRequestsPage min-vh-100">
    <AdminTopBar />
    <div class="container py-4">
      <div class="content">
        <div class="header">
          <div class="title d-flex align-items-center gap-3">
            <div
              class="icon d-flex flex-column flex-md-row align-items-center justify-content-center rounded-3"
              style="width: 50px; height: 50px; background-color: #d2e2ff; color: #0d4dc1"
            >
              <i class="bi bi-file-text fs-4"></i>
            </div>
            <div class="text">
              <h2 class="m-0 mb-1">إدارة طلبات الدعم</h2>
              <p class="m-0 fw-bold" style="color: #78859d; font-size: 13px">
                عرض جميع طلبات الدعم المقدمة من الموظفين ومتابعة حالاتها.
              </p>
            </div>
          </div>
        </div>

        <div class="requests my-3 p-3 bg-white rounded-4 border">
          <div class="requestsHeader d-flex align-items-center justify-content-between">
            <div class="title">
              <div class="mainHead fw-bold fs-5" style="color: #192a4e">جميع الطلبات</div>
              <div class="secondHead small" style="color: #808ca3">
                طلبات الدعم مرتبة من الأحدث الى الأقدم
              </div>
            </div>
            <div
              class="requestsCounter p-2 rounded-3 fw-bold"
              style="background-color: #e8f0ff; color: #0d4dc1"
            >
              {{ pagination.totalRequests }} طلباً
            </div>
          </div>

          <div v-if="isLoading" class="requestsTable table-responsive mt-3 border rounded">
            <table class="table mb-0">
              <thead>
                <tr>
                  <th v-for="n in 7" :key="n" style="background-color: #f0f4fc">
                    <div class="skeleton skeleton-header"></div>
                  </th>
                </tr>
              </thead>

              <tbody>
                <tr v-for="n in 5" :key="n">
                  <td>
                    <div class="py-4">
                      <div class="skeleton skeleton-id"></div>
                    </div>
                  </td>

                  <td>
                    <div class="py-4">
                      <div class="skeleton skeleton-title"></div>
                    </div>
                  </td>

                  <td>
                    <div class="d-flex align-items-center py-4 gap-3">
                      <div class="skeleton skeleton-avatar"></div>
                      <div class="skeleton skeleton-name"></div>
                    </div>
                  </td>

                  <td>
                    <div class="py-3">
                      <div class="skeleton skeleton-status"></div>
                    </div>
                  </td>

                  <td>
                    <div class="py-3">
                      <div class="skeleton skeleton-priority"></div>
                    </div>
                  </td>

                  <td>
                    <div class="py-3">
                      <div class="skeleton skeleton-date"></div>
                      <div class="skeleton skeleton-time mt-2"></div>
                    </div>
                  </td>

                  <td>
                    <div class="py-3">
                      <div class="skeleton skeleton-action"></div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div
            v-else-if="!isLoading && requests.length === 0 && !errorTitle"
            class="emptyState p-4 my-3 rounded-3 text-center border"
            style="background-color: #f5f8fe"
          >
            <img :src="emptyState" alt="Empty State" class="img-fluid" style="width: 250px" />
            <h2 class="title fw-bold mt-2" style="color: #011645">لا توجد طلبات دعم حالياً</h2>
            <p class="m-0" style="color: #33436e">لم يتم تقديم أي طلبات حتى الآن.</p>
          </div>

          <div
            v-else-if="!isLoading && errorTitle"
            class="errorState p-4 my-3 rounded-3 text-center border"
            style="background-color: #f5f8fe"
          >
            <img :src="errorState" alt="Empty State" class="img-fluid" style="width: 300px" />
            <h2 class="title fw-bold mt-2" style="color: #011645">{{ errorTitle }}</h2>
            <p class="m-0" style="color: #33436e">{{ errorDesc }}</p>
            <div class="mainBtn mt-2" v-if="!errorStatus || errorStatus >= 500">
              <button
                class="btn d-flex align-items-center gap-2 text-light mx-auto"
                style="background-color: #0d4dc1"
                :disabled="isLoading"
                @click.prevent="getAllRequests(currentPage)"
              >
                <div class="text">إعادة المحاولة</div>
                <div class="icon"><i class="bi bi-arrow-clockwise"></i></div>
              </button>
            </div>
          </div>

          <div class="requestsTable table-responsive mt-3 border rounded" v-else>
            <table class="table">
              <thead>
                <tr>
                  <th scope="col" style="background-color: #f0f4fc; color: #52617b">رقم الطلب</th>
                  <th scope="col" style="background-color: #f0f4fc; color: #52617b">عنوان الطلب</th>
                  <th scope="col" style="background-color: #f0f4fc; color: #52617b">الموظف</th>
                  <th scope="col" style="background-color: #f0f4fc; color: #52617b">الحالة</th>
                  <th scope="col" style="background-color: #f0f4fc; color: #52617b">الأولوية</th>
                  <th scope="col" style="background-color: #f0f4fc; color: #52617b">
                    تاريخ الإنشاء
                  </th>
                  <th scope="col" style="background-color: #f0f4fc; color: #52617b">الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="request of requests" :key="request?._id">
                  <th scope="row" class="requestNum">
                    <div class="small py-4" style="color: #6b7991">
                      #{{ String(request?._id).substring(0, 10) }}
                    </div>
                  </th>
                  <td class="requestTitle">
                    <div class="title py-4 fw-bold" style="color: #192a4e">
                      {{ request?.title }}
                    </div>
                  </td>
                  <td class="employee">
                    <div class="d-flex align-items-center py-4 gap-3">
                      <div
                        class="icon d-flex align-items-center justify-content-center rounded-pill"
                        style="background-color: #eef3fd; width: 30px; height: 30px"
                      >
                        <i class="bi bi-person text-primary"></i>
                      </div>
                      <div class="name">{{ request?.employeeId?.name || 'موظف' }}</div>
                    </div>
                  </td>
                  <td class="requestStatus">
                    <div class="py-3">
                      <div
                        class="status d-flex align-items-center gap-2 p-2 rounded-2"
                        :class="request?.status"
                        style="width: fit-content"
                      >
                        <div class="icon">
                          <i
                            class="bi"
                            :class="
                              request?.status === 'open'
                                ? 'bi-circle'
                                : request?.status === 'in_progress'
                                  ? 'bi-arrow-repeat'
                                  : request?.status === 'resolved'
                                    ? 'bi-reception-4'
                                    : 'bi-lock'
                            "
                          ></i>
                        </div>
                        <div class="text">
                          {{
                            request?.status === 'open'
                              ? 'مفتوح'
                              : request?.status === 'in_progress'
                                ? 'قيد المعالجة'
                                : request?.status === 'resolved'
                                  ? 'تم الحل'
                                  : 'مغلق'
                          }}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td class="requestPriority">
                    <div class="py-3">
                      <div
                        class="priorityEl d-flex align-items-center gap-2 p-2 rounded-2"
                        :class="request?.priority"
                        style="width: fit-content"
                      >
                        <div class="icon">
                          <i
                            class="bi"
                            :class="
                              request?.priority === 'low'
                                ? 'bi-leaf'
                                : request?.priority === 'medium'
                                  ? 'bi-reception-4'
                                  : request?.priority === 'high'
                                    ? 'bi-flag'
                                    : 'bi-fire'
                            "
                          ></i>
                        </div>
                        <div class="text">
                          {{
                            request?.priority === 'low'
                              ? 'منخفضة'
                              : request?.priority === 'medium'
                                ? 'متوسطة'
                                : request?.priority === 'high'
                                  ? 'عالية'
                                  : 'عاجلة'
                          }}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td class="date">
                    <div class="py-3">
                      <div class="date" style="color: #192a4e">
                        {{ formatDate(request?.createdAt) }}
                      </div>
                      <div class="time small" style="color: #808ca3">
                        {{ formatTime(request?.createdAt) }}
                      </div>
                    </div>
                  </td>
                  <td class="actions">
                    <div class="py-3">
                      <router-link
                        :to="{ name: 'RequestDetailsAdmin', params: { requestId: request._id } }"
                        class="btn d-flex align-items-center gap-2 showDetails border text-decoration-none"
                        style="width: fit-content"
                      >
                        <div class="icon" style="margin-top: 2px"><i class="bi bi-eye"></i></div>
                        <div class="text">عرض التفاصيل</div>
                      </router-link>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div
            class="pagination pt-3 d-flex flex-column flex-md-row align-items-center justify-content-between"
            v-if="!isLoading && requests.length !== 0 && !errorTitle"
          >
            <div class="showMsg small mb-3 mb-md-0" style="color: #65748d">
              عرض
              <span class="fw-bold" style="color: black">
                {{ (pagination.page - 1) * pagination.limit + 1 }} -
                {{ Math.min(pagination.page * pagination.limit, pagination.totalRequests) }}
              </span>
              من أصل
              <span class="fw-bold" style="color: black">
                {{ pagination.totalRequests }}
              </span>
              طلباً
            </div>

            <div class="buttons d-flex align-items-center gap-3">
              <div class="prev">
                <button
                  class="btn btn-outline-primary d-flex align-items-center gap-2"
                  :disabled="!pagination.hasPrevPage"
                  @click.prevent="changePage(pagination.page - 1)"
                >
                  <div class="icon" style="margin-top: 2px">
                    <i class="bi bi-chevron-right"></i>
                  </div>
                  <div class="text">السابق</div>
                </button>
              </div>
              <div class="currentPage">
                صفحة {{ pagination.page }} من {{ pagination.totalPages }}
              </div>
              <div class="next">
                <button
                  class="btn btn-outline-primary d-flex align-items-center gap-2"
                  :disabled="!pagination.hasNextPage"
                  @click.prevent="changePage(pagination.page + 1)"
                >
                  <div class="text">التالي</div>
                  <div class="icon" style="margin-top: 2px">
                    <i class="bi bi-chevron-left"></i>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
import AdminTopBar from '@/components/AdminTopBar.vue'
import { getRequestsAdmin } from '@/services/requestService'
import { onMounted, ref } from 'vue'
import emptyState from '@/assets/adminEmptyState.png'
import errorState from '@/assets/adminErrorState.png'

// define var to store requests
const requests = ref([])

// define var to store pagination obj
const pagination = ref({})

// Define loading state
const isLoading = ref(true)

// Define var to store error
const errorTitle = ref('')
const errorDesc = ref('')
const errorStatus = ref(0)

// Function to handle error
const handleError = (error) => {
  errorStatus.value = error?.response?.status

  if (errorStatus.value === 400) {
    errorTitle.value = 'طلب غير صالح'
    errorDesc.value = 'تعذر عرض الطلبات بسبب بيانات غير صالحة.'
    return
  }

  if (errorStatus.value === 403) {
    errorTitle.value = 'لا تملك صلاحية الوصول'
    errorDesc.value = 'ليس لديك صلاحية لعرض طلبات الدعم.'
    return
  }

  if (errorStatus.value === 429) {
    errorTitle.value = 'محاولات كثيرة'
    errorDesc.value = 'يرجى الانتظار قليلاً قبل إعادة المحاولة.'
    return
  }

  if (errorStatus.value >= 500) {
    errorTitle.value = 'تعذر تحميل الطلبات'
    errorDesc.value = 'حدث خطأ أثناء تحميل الطلبات. يرجى المحاولة مرة أخرى.'
    return
  }

  errorTitle.value = 'تعذر الاتصال بالخادم'
  errorDesc.value = 'تحقق من اتصالك بالإنترنت وحاول مرة أخرى.'
}

// Function to get all requests
const getAllRequests = async (page = 1) => {
  isLoading.value = true
  errorTitle.value = ''
  errorDesc.value = ''
  errorStatus.value = 0
  try {
    const response = await getRequestsAdmin(page)

    requests.value = response.requests
    pagination.value = response.pagination
  } catch (error) {
    handleError(error)
  } finally {
    isLoading.value = false
  }
}

// Arabic months
const months = ref([
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
])

// Function to format Date
const formatDate = (date) => {
  const normalizeDate = new Date(date)
  const day = normalizeDate.getDate()
  const month = normalizeDate.getMonth()
  const year = normalizeDate.getFullYear()

  return day + ' ' + months.value[month] + ' ' + year
}

const formatTime = (date) => {
  const normalizeDate = new Date(date)

  const hours = normalizeDate.getHours()

  const minutes = normalizeDate.getMinutes()

  return hours.toString().padStart(2, '0') + ':' + minutes.toString().padStart(2, '0')
}

// define var to store current page
const currentPage = ref(1)

// Function to change page
const changePage = async (page) => {
  currentPage.value = page
  await getAllRequests(page)
}

onMounted(async () => {
  await getAllRequests()
})
</script>

<style lang="scss" scoped>
td {
  white-space: nowrap;
}
.status.open {
  background-color: #e8f0ff;
  color: #0050fb;
}

.status.in_progress {
  background-color: #fdf0d8;
  color: #fe9f16;
}

.status.resolved {
  background-color: #e4fce8;
  color: #30aa62;
}
.status.closed {
  background-color: #f0f2f4;
  color: #575f70;
}

.priorityEl.low {
  background-color: #e7f5ee;
  color: #04a854;
}
.priorityEl.medium {
  background-color: #e5edff;
  color: #0e5bea;
}
.priorityEl.high {
  background-color: #fff0d2;

  color: #fd8e07;
}
.priorityEl.urgent {
  background-color: #fce4e7;
  color: #fc3846 !important;
}

.showDetails {
  background-color: #f6f9ff;
  color: #0d4dc1;
  border-color: #cbdafa !important;
  transition: 0.2s;
  &:hover {
    background-color: #0055ff !important;
    color: white !important;
  }
}

.skeleton {
  background: linear-gradient(90deg, #edf1f7 25%, #f8faff 50%, #edf1f7 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite linear;
  border-radius: 5px;
}

.skeleton-header {
  width: 75px;
  height: 14px;
}

.skeleton-id {
  width: 90px;
  height: 14px;
}

.skeleton-title {
  width: 150px;
  height: 16px;
}

.skeleton-avatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  flex-shrink: 0;
}

.skeleton-name {
  width: 95px;
  height: 14px;
}

.skeleton-status {
  width: 105px;
  height: 36px;
  border-radius: 6px;
}

.skeleton-priority {
  width: 85px;
  height: 36px;
  border-radius: 6px;
}

.skeleton-date {
  width: 95px;
  height: 14px;
}

.skeleton-time {
  width: 55px;
  height: 11px;
}

.skeleton-action {
  width: 125px;
  height: 38px;
  border-radius: 6px;
}

@keyframes shimmer {
  0% {
    background-position: 200% 0;
  }

  100% {
    background-position: -200% 0;
  }
}
</style>
