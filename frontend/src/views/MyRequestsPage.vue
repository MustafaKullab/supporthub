<template>
  <section class="MyRequests">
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
                  style="width: 50px; height: 50px; background-color: #d2e2ff; color: #0d4dc1"
                >
                  <i class="bi bi-file-text fs-4"></i>
                </div>
                <div class="text">
                  <h2 class="m-0 mb-1">طلباتي</h2>
                  <p class="m-0 fw-bold" style="color: #78859d">
                    تابع جميع طلبات الدعم التي قمت بإنشائها وحالة كل طلب.
                  </p>
                </div>
              </div>
              <div class="backToHome">
                <router-link :to="{ name: 'HomePage' }" class="btn text-decoration-none"
                  >العودة للرئيسية</router-link
                >
              </div>
            </div>

            <div class="row my-3">
              <div class="col-lg-8 mb-3 mb-lg-0">
                <div class="p-3 bg-white rounded-4 border shadow-sm">
                  <div
                    class="requestsCount d-flex align-items-center gap-2 py-2 px-4 ms-auto rounded-4 fw-bold"
                    style="background-color: #e0ebfd; width: fit-content"
                  >
                    <div class="icon" style="color: #034dfc">
                      <i class="bi bi-file-text fs-4"></i>
                    </div>
                    <div class="text">{{ pagination.totalRequests }} طلبات</div>
                  </div>

                  <div v-if="isLoading" class="my-3">
                    <div
                      v-for="n in 8"
                      :key="n"
                      class="requestCard skeleton-card p-2 border rounded-4 shadow-sm d-flex flex-column flex-md-row flex-lg-column flex-xxl-row align-items-center justify-content-between gap-2 mb-2"
                    >
                      <div class="requestNameAndDes me-auto w-100 pe-3">
                        <div class="skeleton skeleton-title mb-2"></div>
                        <div class="skeleton skeleton-description"></div>
                      </div>

                      <div class="d-flex align-items-center justify-content-between me-auto gap-4">
                        <div class="skeleton skeleton-status"></div>
                        <div class="skeleton skeleton-priority"></div>
                      </div>

                      <div class="date d-flex gap-2 me-auto w-100">
                        <div class="skeleton skeleton-date"></div>
                      </div>

                      <div class="skeleton skeleton-button flex-shrink-0"></div>
                    </div>
                  </div>

                  <div class="errorState text-center" v-else-if="hasError">
                    <div class="image">
                      <img
                        :src="errorState"
                        class="img-fluid"
                        style="width: 350px"
                        alt="Error State"
                      />
                    </div>
                    <div class="text">
                      <h2>تعذر جلب الطلبات حالياً</h2>
                      <p class="m-0 text-mu mb-2 fw-bold" style="color: #78859d">
                        حدث خطأ أثناء الاتصال بالخادم. يرجى التحقق من اتصالك بالانترنت وإعادة
                        المحاولة.
                      </p>
                      <div class="CreateReq mb-3">
                        <button
                          class="btn btn-outline-primary d-flex align-items-center justify-content-center gap-2 text-light w-50 mx-auto rounded-pill"
                          style="background-color: #0d4dc1"
                          @click.prevent="getRequests"
                        >
                          <div class="icon"><i class="bi bi-arrow-repeat"></i></div>
                          <div class="text">إعادة المحاولة</div>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div v-else-if="requests.length > 0">
                    <div class="requests mt-2" style="height: 545px; overflow: auto">
                      <div
                        class="requestCard p-2 border rounded-4 shadow-sm d-flex flex-column flex-md-row flex-lg-column flex-xxl-row align-items-center justify-content-between gap-2 mb-2"
                        v-for="request of requests"
                        :key="request._id"
                      >
                        <div class="requestNameAndDes me-auto pe-3">
                          <div class="name fs-5 fw-bold">{{ request.title }}</div>
                          <div class="description small" style="color: #70758d">
                            {{ request.description }}
                          </div>
                        </div>
                        <div
                          class="d-flex align-items-center justify-content-between me-auto gap-4"
                        >
                          <div
                            class="status d-flex align-items-center gap-2 p-2 px-3 rounded-pill"
                            :class="request.status"
                          >
                            <div class="icon">
                              <i
                                class="bi"
                                :class="
                                  request.status === 'open'
                                    ? 'bi-circle'
                                    : request.status === 'in_progress'
                                      ? 'bi-arrow-repeat'
                                      : request.status === 'resolved'
                                        ? 'bi-reception-4'
                                        : 'bi-lock'
                                "
                              ></i>
                            </div>
                            <div class="text">
                              {{
                                request.status === 'open'
                                  ? 'مفتوح'
                                  : request.status === 'in_progress'
                                    ? 'قيد المعالجة'
                                    : request.status === 'resolved'
                                      ? 'تم الحل'
                                      : 'مغلق'
                              }}
                            </div>
                          </div>
                          <div
                            class="priorityEl d-flex align-items-center gap-2"
                            :class="request.priority"
                            style="width: 80px"
                          >
                            <div class="icon">
                              <i
                                class="bi"
                                :class="
                                  request.priority === 'low'
                                    ? 'bi-leaf'
                                    : request.priority === 'medium'
                                      ? 'bi-reception-4'
                                      : request.priority === 'high'
                                        ? 'bi-flag'
                                        : 'bi-fire'
                                "
                              ></i>
                            </div>
                            <div class="text">
                              {{
                                request.priority === 'low'
                                  ? 'منخفضة'
                                  : request.priority === 'medium'
                                    ? 'متوسطة'
                                    : request.priority === 'high'
                                      ? 'عالية'
                                      : 'عاجلة'
                              }}
                            </div>
                          </div>
                        </div>

                        <div class="date d-flex gap-2 me-auto" style="color: #3b3d46">
                          <div class="icon"><i class="bi bi-calendar4"></i></div>
                          <div class="text">
                            <div class="date">{{ formatDate(request.createdAt) }}</div>
                            <div class="time">{{ formatTime(request.createdAt) }}</div>
                          </div>
                        </div>
                        <div class="text-end">
                          <router-link
                            class="btn rounded-pill d-flex align-items-center justify-content-center"
                            style="
                              border: none;
                              width: 35px;
                              height: 35px;
                              background-color: #e7f0fe;
                            "
                            :to="{ name: 'RequestDetails', params: { requestId: request._id } }"
                          >
                            <i class="bi bi-arrow-right"></i>
                          </router-link>
                          <div />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="emptyState text-center" v-else>
                    <div class="image">
                      <img
                        :src="emptyState"
                        class="img-fluid"
                        style="width: 350px"
                        alt="Empty State"
                      />
                    </div>
                    <div class="text">
                      <h2>لا توجد طلبات دعم حتى الآن</h2>
                      <p class="m-0 text-mu mb-2 fw-bold" style="color: #78859d">
                        يمكنك إنشاء أول طلب من خلال زر "إنشاء طلب جديد".
                      </p>
                      <div class="CreateReq mainBtn">
                        <router-link
                          :to="{ name: 'CreateRequest' }"
                          class="btn d-flex align-items-center justify-content-center gap-2 text-light w-50 mx-auto rounded-pill"
                          style="background-color: #0d4dc1"
                        >
                          <div class="icon"><i class="bi bi-plus-square"></i></div>
                          <div class="text">إنشاء طلب جديد</div>
                        </router-link>
                      </div>
                    </div>
                  </div>

                  <div
                    class="pagination-skeleton d-flex align-items-center justify-content-between"
                    v-if="isLoading"
                  >
                    <div class="skeleton skeleton-text schedule"></div>

                    <div class="pages d-flex align-items-center gap-2">
                      <div class="skeleton skeleton-button"></div>

                      <div class="d-flex align-items-center gap-2">
                        <div class="skeleton skeleton-page"></div>
                        <div class="skeleton skeleton-page"></div>
                        <div class="skeleton skeleton-page"></div>
                      </div>

                      <div class="skeleton skeleton-button"></div>
                    </div>

                    <div class="skeleton skeleton-select"></div>
                  </div>

                  <div
                    class="pagination d-flex flex-wrap align-items-center justify-content-center justify-content-md-between gap-3"
                    v-else-if="!isLoading && !hasError && requests.length > 0"
                  >
                    <div class="schedule" v-if="!hasError">
                      عرض {{ (pagination.page - 1) * pagination.limit + 1 }}-{{
                        Math.min(pagination.page * pagination.limit, pagination.totalRequests)
                      }}
                      من {{ pagination.totalRequests }} طلباً
                    </div>

                    <div class="pages d-flex align-items-center gap-2">
                      <div class="prevButton">
                        <button
                          class="btn"
                          @click.prevent="changePage(pagination.page - 1)"
                          :disabled="!pagination.hasPrevPage"
                        >
                          <i class="bi bi-arrow-right"></i>
                        </button>
                      </div>
                      <div class="pages d-flex align-items-center gap-2">
                        <button
                          class="btn page"
                          v-for="page of pages"
                          :key="page"
                          :class="page === pagination.page ? 'active' : ''"
                          @click.prevent="changePage(page)"
                        >
                          {{ page }}
                        </button>
                      </div>
                      <div class="nextButton">
                        <button
                          class="btn"
                          @click.prevent="changePage(pagination.page + 1)"
                          :disabled="!pagination.hasNextPage"
                        >
                          <i class="bi bi-arrow-left"></i>
                        </button>
                      </div>
                    </div>

                    <div class="changeLimit">
                      <select
                        class="form-select"
                        @change.prevent="changeLimit(limit)"
                        v-model="limit"
                      >
                        <option value="5" selected>5 طلبات لكل صفحة</option>
                        <option value="10">10 طلب لكل صفحة</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              <div class="col-lg-4">
                <div class="bg-white rounded-4 border shadow-sm">
                  <div class="image">
                    <img
                      :src="MyRequestsImg"
                      class="img-fluid"
                      style="border-top-left-radius: 15px; border-top-right-radius: 15px"
                      alt="Create Request Img"
                    />
                  </div>
                  <div class="p-3">
                    <div class="advices">
                      <h4>تابع طلباتك بسهولة</h4>
                      <p class="small" style="color: #7e8ca4">
                        اعرض تفاصيل طلبات الدعم التي قمت بانشائها وتابع حالتها حتى يتم اتمامها
                      </p>
                    </div>

                    <div class="tips">
                      <div class="tip d-flex align-items-center gap-3 pb-3 mb-3 border-bottom">
                        <div
                          class="icon d-flex align-items-center justify-content-center rounded-3"
                          style="
                            width: 40px;
                            height: 40px;
                            background-color: #d2e2ff;
                            color: #0d4dc1;
                          "
                        >
                          <i class="bi bi-arrow-repeat fs-5"></i>
                        </div>
                        <div class="text">
                          <h6 class="m-0 mb-1">معرفة الحالة</h6>
                          <p class="m-0 small text-muted">
                            تابع حالة كل طلب (مفتوح، قيد المعالجة، تم الحل، مغلق).
                          </p>
                        </div>
                      </div>
                      <div class="tip d-flex align-items-center gap-3 pb-3 mb-3 border-bottom">
                        <div
                          class="icon d-flex align-items-center justify-content-center rounded-3"
                          style="
                            width: 40px;
                            height: 40px;
                            background-color: #d2e2ff;
                            color: #0d4dc1;
                          "
                        >
                          <i class="bi bi-file-text fs-5"></i>
                        </div>
                        <div class="text">
                          <h6 class="m-0 mb-1">تفاصيل واضحة</h6>
                          <p class="m-0 small text-muted">اطلع على عنوان ووصف كل طلب</p>
                        </div>
                      </div>
                      <div class="tip d-flex align-items-center gap-3 pb-3 mb-3 border-bottom">
                        <div
                          class="icon d-flex align-items-center justify-content-center rounded-3"
                          style="
                            width: 40px;
                            height: 40px;
                            background-color: #d2e2ff;
                            color: #0d4dc1;
                          "
                        >
                          <i class="bi bi-plus-lg fs-5"></i>
                        </div>
                        <div class="text">
                          <h6 class="m-0 mb-1">إنشاء طلب جديد</h6>
                          <p class="m-0 small text-muted">
                            يمكنك دائماً إنشاء طلب دعم جديد عند الحاجة .
                          </p>
                        </div>
                      </div>
                    </div>
                    <div class="CreateReq mainBtn">
                      <router-link
                        :to="{ name: 'CreateRequest' }"
                        class="btn d-flex align-items-center justify-content-center gap-2 text-light"
                        style="background-color: #0d4dc1"
                      >
                        <div class="icon"><i class="bi bi-plus-square"></i></div>
                        <div class="text">إنشاء طلب جديد</div>
                      </router-link>
                    </div>
                  </div>
                </div>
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
import MyRequestsImg from '@/assets/MyReqImg.png'
import { computed, onMounted, ref } from 'vue'
import { getMyRequests } from '@/services/requestService'
import emptyState from '@/assets/emptyState.png'
import errorState from '@/assets/errorState.png'

// Define array to store requests
const requests = ref([])

// Define pagination obj
const pagination = ref({})

// Define limit
const limit = ref(5)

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

const isLoading = ref(false)
const hasError = ref(false)

// Function to get requests
const getRequests = async ({ page = 1, limit = 5 } = {}) => {
  if (isLoading.value) return

  isLoading.value = true
  hasError.value = false

  try {
    const response = await getMyRequests(page, limit)
    requests.value = response.requests
    pagination.value = response.pagination
  } catch (error) {
    hasError.value = true
    requests.value = []
    console.error('Error fetching requests:', error)
  } finally {
    isLoading.value = false
  }
}

// computed to return array of pages
const pages = computed(() => {
  const totalPages = Number(pagination.value?.totalPages) || 1
  const page = Number(pagination.value?.page) || 1
  let pagesArr = []

  if (totalPages < 3) {
    for (let p = 1; p <= totalPages; p++) {
      pagesArr.push(p)
    }
  } else if (page === 1) {
    pagesArr.push(1, 2, 3)
  } else if (totalPages === page) {
    pagesArr.push(page - 2)
    pagesArr.push(page - 1)
    pagesArr.push(page)
  } else {
    pagesArr.push(page - 1)
    pagesArr.push(page)
    pagesArr.push(page + 1)
  }

  return pagesArr
})

// Function To Change Page
const changePage = async (page) => {
  await getRequests({ page, limit: Number(limit.value) })
}

// Function To Change limit
const changeLimit = async (limit) => {
  await getRequests({ page: 1, limit })
}

onMounted(async () => {
  await getRequests()
})
</script>

<style lang="scss" scoped>
.backToHome {
  a {
    background-color: white !important;
    border: 1px solid #cad9f8 !important;
    color: #1155cf !important;
  }
  &:hover a {
    background-color: #1155cf !important;
    color: white !important;
  }
}
.requestCard {
  .requestNameAndDes {
    .description {
      width: 265px !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
      white-space: nowrap;
    }
    @media (min-width: 1400px) {
      border-left: 1px solid #ccc;
    }
    @media (min-width: 767px) and (max-width: 991px) {
      border-left: 1px solid #ccc;
    }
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
    .icon {
      color: #04a854;
    }
  }
  .priorityEl.medium {
    .icon {
      color: #0e5bea;
    }
  }
  .priorityEl.high {
    .icon {
      color: #fd8e07;
    }
  }
  .priorityEl.urgent {
    color: #fc3846 !important;
  }

  a {
    transition: 0.3s;
    &:hover {
      background-color: #d8e6ff !important;
    }
  }
}

.skeleton-card {
  width: 100%;
  min-width: 0;
  overflow: hidden;
  box-sizing: border-box;
}

.skeleton {
  background: linear-gradient(90deg, #eeeeee 25%, #f7f7f7 50%, #eeeeee 75%);
  background-size: 200% 100%;
  animation: skeleton-loading 1.5s infinite;
  border-radius: 8px;
  flex-shrink: 0;
}

.skeleton-title {
  width: 180px;
  max-width: 100%;
  height: 20px;
}

.skeleton-description {
  width: 265px;
  max-width: 100%;
  height: 13px;
}

.skeleton-status {
  width: 110px;
  height: 38px;
  border-radius: 30px;
}

.skeleton-priority {
  width: 75px;
  height: 20px;
}

.skeleton-date {
  width: 120px;
  height: 35px;
}

.skeleton-button {
  width: 20px !important;
  height: 20px !important;
  min-width: 20px !important;
  border-radius: 50% !important;
  flex-shrink: 0 !important;
}

@keyframes skeleton-loading {
  0% {
    background-position: 200% 0;
  }

  100% {
    background-position: -200% 0;
  }
}

.skeleton {
  background: linear-gradient(90deg, #eeeeee 25%, #f8f8f8 50%, #eeeeee 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite linear;
  border-radius: 6px;
}

.skeleton-text {
  width: 150px;
  height: 18px;
}

.skeleton-button {
  width: 38px;
  height: 38px;
  border-radius: 6px;
}

.skeleton-page {
  width: 38px;
  height: 38px;
  border-radius: 6px;
}

.skeleton-select {
  width: 190px;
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

@media (max-width: 768px) {
  .pagination-skeleton {
    flex-wrap: wrap;
    gap: 15px;
  }
}

.pages {
  button {
    border: 1px solid #ccc;
    transition: 0.3;
    &:hover,
    &.active {
      border-color: #0050fb !important;
      background-color: #0050fb !important;
      color: white !important;
    }
  }
}
</style>
