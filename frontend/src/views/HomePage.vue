<template>
  <section class="HomePage">
    <div class="container-fluid">
      <div class="row">
        <div class="col-lg-2 p-0">
          <SideBar />
        </div>
        <div class="col-lg-10 p-0">
          <TopBar />

          <div class="content p-4">
            <div
              class="header d-flex flex-column flex-md-row align-items-center justify-content-between gap-3"
            >
              <div class="title d-flex align-items-center gap-3">
                <div
                  class="icon d-flex align-items-center justify-content-center rounded-3"
                  style="
                    width: 50px;
                    height: 50px;
                    background-color: #d2e2ff;
                    color: #0d4dc1;
                    flex-shrink: 0;
                  "
                >
                  <i class="bi bi-file-earmark-plus fs-4"></i>
                </div>
                <div class="text">
                  <h2 class="m-0 mb-1">أهلاً بك، {{ authStore?.user?.name || 'عزيزي' }}</h2>
                  <p class="m-0 fw-bold" style="color: #78859d">
                    تابع طلبات الدعم الخاصة بك وتعرّف على آخر تحديثاتها.
                  </p>
                </div>
              </div>
              <div class="backToHome mainBtn">
                <router-link
                  :to="{ name: 'CreateRequest' }"
                  class="btn text-decoration-none text-light d-flex align-items-center gap-2"
                  style="background-color: #0d4dc1"
                >
                  <div class="icon" style="margin-top: 2px"><i class="bi bi-file-plus"></i></div>
                  <div class="text">إنشاء طلب دعم جديد</div>
                </router-link>
              </div>
            </div>

            <div class="statictis my-3">
              <div class="title fw-bold fs-5 mb-2">نظرة عامة على طلباتك.</div>
              <div class="row boxes">
                <div class="col-lg-3 px-1 mb-3 mb-lg-0 text-center text-lg-start">
                  <div class="box p-3 bg-white rounded-3 border">
                    <div
                      class="icon d-flex align-items-center justify-content-center rounded mx-auto mx-lg-0"
                      style="background-color: #dce8ff; color: #0d4dc1; width: 40px; height: 40px"
                    >
                      <i class="bi bi-file-text fs-5"></i>
                    </div>
                    <div class="title mt-2" style="color: #74829a">إجمالي الطلبات</div>
                    <div class="number fs-3 fw-bold m-0">{{ summary.totalRequests || 0 }}</div>
                  </div>
                </div>
                <div class="col-lg-2 px-1 mb-3 mb-lg-0 text-center text-lg-start">
                  <div class="box p-3 bg-white rounded-3 border">
                    <div
                      class="icon d-flex align-items-center justify-content-center rounded mx-auto mx-lg-0"
                      style="background-color: #dce8ff; color: #0d4dc1; width: 40px; height: 40px"
                    >
                      <i class="bi bi-circle fs-5"></i>
                    </div>
                    <div class="title mt-2" style="color: #74829a">مفتوحة</div>
                    <div class="number fs-3 fw-bold m-0">{{ summary?.openRequests || 0 }}</div>
                  </div>
                </div>
                <div class="col-lg-2 px-1 mb-3 mb-lg-0 text-center text-lg-start">
                  <div class="box p-3 bg-white rounded-3 border">
                    <div
                      class="icon d-flex align-items-center justify-content-center rounded mx-auto mx-lg-0"
                      style="background-color: #fdf0d8; color: #b97508; width: 40px; height: 40px"
                    >
                      <i class="bi bi-arrow-repeat fs-5"></i>
                    </div>
                    <div class="title mt-2" style="color: #74829a">قيد المعالجة</div>
                    <div class="number fs-3 fw-bold m-0">
                      {{ summary?.inProgressRequests || 0 }}
                    </div>
                  </div>
                </div>
                <div class="col-lg-2 px-1 mb-3 mb-lg-0 text-center text-lg-start">
                  <div class="box p-3 bg-white rounded-3 border">
                    <div
                      class="icon d-flex align-items-center justify-content-center rounded mx-auto mx-lg-0"
                      style="background-color: #e4fce8; color: #198754; width: 40px; height: 40px"
                    >
                      <i class="bi bi-check-circle fs-5"></i>
                    </div>
                    <div class="title mt-2" style="color: #74829a">تم الحل</div>
                    <div class="number fs-3 fw-bold m-0">{{ summary?.resolvedRequests || 0 }}</div>
                  </div>
                </div>
                <div class="col-lg-3 px-1 text-center text-lg-start">
                  <div class="box p-3 bg-white rounded-3 border">
                    <div
                      class="icon d-flex align-items-center justify-content-center rounded mx-auto mx-lg-0"
                      style="background-color: #f0f2f4; color: #575f70; width: 40px; height: 40px"
                    >
                      <i class="bi bi-lock fs-5"></i>
                    </div>
                    <div class="title mt-2" style="color: #74829a">مغلقة</div>
                    <div class="number fs-3 fw-bold m-0">{{ summary?.closedRequests || 0 }}</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="recentRequests bg-white p-3 rounded-3">
              <div class="header d-flex align-items-center justify-content-between">
                <div class="title d-flex align-items-center gap-3">
                  <div
                    class="icon d-flex align-items-center justify-content-center rounded"
                    style="background-color: #dce8ff; color: #0d4dc1; width: 40px; height: 40px"
                  >
                    <i class="bi bi-clock fs-5"></i>
                  </div>
                  <div class="text">
                    <div class="fw-bold fs-5">أحدث الطلبات</div>
                    <div class="note m-0 small" style="color: #8490a6">
                      آخر ثلاثة طلبات دعم قمت بإنشائها.
                    </div>
                  </div>
                </div>
                <router-link
                  :to="{ name: 'MyRequestsPage' }"
                  class="text-decoration-none d-flex align-items-center gap-2"
                >
                  <div class="text">عرض جميع الطلبات</div>
                  <div class="icon" style="margin-top: 3px">
                    <i class="bi bi-arrow-left"></i>
                  </div>
                </router-link>
              </div>

              <div class="requestsTable table-responsive mt-3 border rounded" v-if="isLoading">
                <table class="table">
                  <thead>
                    <tr>
                      <th scope="col">عنوان الطلب</th>
                      <th scope="col">الحالة</th>
                      <th scope="col">الأولوية</th>
                      <th scope="col">تاريخ الإنشاء</th>
                      <th scope="col">الإجراءات</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr v-for="n in 3" :key="n">
                      <td>
                        <div class="skeleton skeleton-title"></div>
                      </td>

                      <td>
                        <div class="skeleton skeleton-badge"></div>
                      </td>

                      <td>
                        <div class="skeleton skeleton-badge"></div>
                      </td>

                      <td>
                        <div class="skeleton skeleton-date"></div>
                        <div class="skeleton skeleton-time"></div>
                      </td>

                      <td>
                        <div class="skeleton skeleton-button"></div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div
                class="errorState p-3 bg-white rounded text-center"
                v-else-if="!isLoading && titleError"
              >
                <div class="image">
                  <img :src="homeError" style="width: 260px" alt="Error" />
                </div>
                <div class="text my-2">
                  <div class="fw-bold fs-4">{{ titleError }}</div>
                </div>
                <button
                  class="btn btn-outline-primary d-flex align-items-center justify-content-center text-center mx-auto gap-2"
                  @click.prevent="getRequestsSummaryFunc"
                  v-if="statusError >= 500 || !statusError"
                >
                  <div class="icon"><i class="bi bi-repeat"></i></div>
                  <div class="text">إعادة المحاولة</div>
                </button>
              </div>

              <div
                class="emptyState text-center"
                v-else-if="!isLoading && !titleError && requests.length === 0"
              >
                <div class="image">
                  <img :src="emptyStateHome" style="width: 260px" alt="Empty State" />
                </div>
                <div class="text mb-2">
                  <div class="fs-4 fw-bold">لا توجد طلبات حديثة بعد</div>
                  <div class="text-muted">لم تقم بإنشاء أي طلبات دعم حتى الآن</div>
                </div>
                <div class="mainBtn">
                  <router-link
                    :to="{ name: 'CreateRequest' }"
                    class="btn text-decoration-none text-light d-flex align-items-center gap-2 mx-auto py-1 px-2"
                    style="background-color: #0d4dc1; width: fit-content"
                  >
                    <div class="icon" style="margin-top: 3px">
                      <i class="bi bi-file-earmark-plus fs-4"></i>
                    </div>
                    <div class="text">إنشاء طلب دعم جديد</div>
                  </router-link>
                </div>
              </div>
              <div class="requestsTable table-responsive mt-3 border rounded" v-else>
                <table class="table">
                  <thead>
                    <tr>
                      <th scope="col" style="background-color: #f0f4fc; color: #52617b">
                        عنوان الطلب
                      </th>
                      <th scope="col" style="background-color: #f0f4fc; color: #52617b">الحالة</th>
                      <th scope="col" style="background-color: #f0f4fc; color: #52617b">
                        الأولوية
                      </th>
                      <th scope="col" style="background-color: #f0f4fc; color: #52617b">
                        تاريخ الإنشاء
                      </th>
                      <th scope="col" style="background-color: #f0f4fc; color: #52617b">
                        الإجراءات
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="request of requests" :key="request?._id">
                      <td class="requestTitle">
                        <div class="title py-4 fw-bold" style="color: #192a4e">
                          {{ request?.title }}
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
                            :to="{
                              name: 'RequestDetails',
                              params: { requestId: request?._id },
                            }"
                            class="btn d-flex align-items-center gap-2 showDetails border text-decoration-none"
                            style="width: fit-content"
                          >
                            <div class="icon" style="margin-top: 2px">
                              <i class="bi bi-eye"></i>
                            </div>
                            <div class="text">عرض التفاصيل</div>
                          </router-link>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
import SideBar from '@/components/SideBar.vue'
import TopBar from '@/components/TopBar.vue'
import { getRequestsSummary } from '@/services/requestService'
import { useAuthStore } from '@/stores/authStore'
import { onMounted, ref } from 'vue'
import homeError from '@/assets/homeError.png'
import emptyStateHome from '@/assets/emptyStateHome.png'

// define auth store
const authStore = useAuthStore()

// define requests arr
const requests = ref([])

// define summary
const summary = ref({})

// Define loading state
const isLoading = ref(true)

// Define error title
const titleError = ref('')
const statusError = ref(0)

// Function to handle with error
const handleWithError = async (error) => {
  statusError.value = error?.response?.status

  if (statusError.value === 401) {
    titleError.value = 'يُعالج من خلال نظام المصادقة الموجود مسبقاً.'
    return
  }

  if (statusError.value === 429) {
    titleError.value = 'تم تجاوز عدد المحاولات المسموح بها، يرجى المحاولة لاحقاً.'
    return
  }

  if (statusError.value >= 500) {
    titleError.value = 'حدث خطأ أثناء تحميل بيانات طلبات الدعم الخاصة بك.'
    return
  }

  titleError.value = 'تحقق من اتصالك بالإنترنت وحاول مرة أخرى.'
}

const getRequestsSummaryFunc = async () => {
  isLoading.value = true
  titleError.value = ''
  statusError.value = 0
  try {
    const response = await getRequestsSummary()
    summary.value = response.summary
    requests.value = response.recentRequests
  } catch (error) {
    await handleWithError(error)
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

onMounted(async () => {
  await getRequestsSummaryFunc()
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

.requestsTable thead th {
  background-color: #f0f4fc;
  color: #52617b;
  white-space: nowrap;
  padding: 15px;
}

.requestsTable tbody td {
  padding: 16px 12px;
  vertical-align: middle;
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

@media (max-width: 767px) {
  .note {
    font-size: 11px !important;
  }
}

.skeleton {
  position: relative;
  background-color: #edf1f7;
  border-radius: 6px;
}

.skeleton::after {
  content: '';
  position: absolute;
  inset: 0;
  transform: translateX(-100%);
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.8), transparent);
  animation: skeleton-loading 1.5s infinite;
}

.skeleton-title {
  width: 75%;
  height: 18px;
  margin: 12px 0;
}

.skeleton-badge {
  width: 105px;
  height: 36px;
  border-radius: 8px;
}

.skeleton-date {
  width: 100px;
  height: 15px;
  margin-bottom: 8px;
}

.skeleton-time {
  width: 65px;
  height: 12px;
}

.skeleton-button {
  width: 125px;
  height: 38px;
  border-radius: 6px;
}

@keyframes skeleton-loading {
  100% {
    transform: translateX(100%);
  }
}
</style>
