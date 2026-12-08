<template>
  <section class="RequestDetails">
    <div class="container-fluid">
      <div class="row">
        <div class="col-lg-2 p-0">
          <SideBar />
        </div>
        <div class="col-lg-10 p-0">
          <TopBar />

          <div class="content p-4">
            <div class="header d-flex align-items-center justify-content-between">
              <div class="title d-flex align-items-center gap-3">
                <div
                  class="icon d-flex align-items-center justify-content-center rounded-3"
                  style="width: 50px; height: 50px; background-color: #d2e2ff; color: #0d4dc1"
                >
                  <i class="bi bi-file-text fs-4"></i>
                </div>
                <div class="text">
                  <h2 class="m-0 mb-1">تفاصيل الطلب</h2>
                  <p class="m-0 fw-bold" style="color: #78859d">
                    عرض جميع المعلومات المتعلقة بطلب الدعم.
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
                <div
                  class="p-3 bg-white rounded-4 border shadow-sm skeleton-wrapper mb-3"
                  v-if="isLoading"
                >
                  <div class="d-flex align-items-center justify-content-between">
                    <div class="d-flex align-items-center gap-2">
                      <div class="skeleton skeleton-icon"></div>
                      <div class="d-flex align-items-center gap-2">
                        <div class="skeleton skeleton-text" style="width: 75px"></div>
                        <div class="skeleton skeleton-text" style="width: 95px"></div>
                      </div>
                    </div>
                    <div class="skeleton skeleton-button"></div>
                  </div>

                  <hr />

                  <div class="d-flex align-items-center gap-3">
                    <div class="skeleton skeleton-title-icon"></div>
                    <div class="flex-grow-1">
                      <div
                        class="skeleton skeleton-text mb-2"
                        style="width: 65%; height: 22px"
                      ></div>
                      <div class="skeleton skeleton-text" style="width: 35%"></div>
                    </div>
                  </div>

                  <hr />

                  <div class="d-flex align-items-center justify-content-evenly">
                    <div>
                      <div class="skeleton skeleton-text mb-3" style="width: 75px"></div>
                      <div class="skeleton skeleton-badge"></div>
                    </div>

                    <div class="vr mx-3"></div>

                    <div>
                      <div class="skeleton skeleton-text mb-3" style="width: 60px"></div>
                      <div class="skeleton skeleton-badge"></div>
                    </div>
                  </div>

                  <hr />

                  <div>
                    <div class="d-flex align-items-center gap-2 mb-3">
                      <div class="skeleton skeleton-small-icon"></div>
                      <div class="skeleton skeleton-text" style="width: 100px"></div>
                    </div>

                    <div class="skeleton skeleton-line mb-2"></div>
                    <div class="skeleton skeleton-line mb-2"></div>
                    <div class="skeleton skeleton-line" style="width: 65%"></div>
                  </div>

                  <hr />

                  <div class="d-flex align-items-center justify-content-evenly">
                    <div>
                      <div class="d-flex align-items-center gap-2 mb-2">
                        <div class="skeleton skeleton-small-icon"></div>
                        <div class="skeleton skeleton-text" style="width: 100px"></div>
                      </div>
                      <div class="skeleton skeleton-text" style="width: 150px"></div>
                    </div>

                    <div class="vr"></div>

                    <div>
                      <div class="d-flex align-items-center gap-2 mb-2">
                        <div class="skeleton skeleton-small-icon"></div>
                        <div class="skeleton skeleton-text" style="width: 90px"></div>
                      </div>
                      <div class="skeleton skeleton-text" style="width: 150px"></div>
                    </div>
                  </div>
                </div>
                <div
                  class="p-3 bg-white rounded-4 border shadow-sm text-center mb-3"
                  v-else-if="!isLoading && errorTitle"
                >
                  <div class="image">
                    <img
                      :src="errStateReqDetailsImg"
                      class="img-fluid"
                      style="width: 280px"
                      alt="Error state"
                    />
                  </div>
                  <h2 class="title m-0 mb-1 fw-bold">{{ errorTitle }}</h2>
                  <div class="fs-5" style="color: #606685">{{ errorMsg }}</div>
                  <div class="buttons d-flex align-items-center justify-content-center gap-2 mt-3">
                    <div class="retry mainBtn" v-if="status >= 500 || !status">
                      <button
                        class="btn d-flex align-items-center gap-2 text-light"
                        @click.prevent="getRequestFunc"
                        style="background-color: #0d4dc1"
                      >
                        <div class="icon"><i class="bi bi-repeat"></i></div>
                        <div class="text">إعادة المحاولة</div>
                      </button>
                    </div>
                    <div class="backToReq">
                      <router-link
                        :to="{ name: status === 401 ? 'Login' : 'MyRequestsPage' }"
                        class="btn btn-outline-primary d-flex align-items-center justify-content-center gap-2"
                      >
                        <div class="text">
                          {{ status === 401 ? 'تسجيل الدخول' : 'العودة الى طلباتي' }}
                        </div>
                        <div class="icon"><i class="bi bi-arrow-left"></i></div>
                      </router-link>
                    </div>
                  </div>
                </div>
                <div class="p-3 bg-white rounded-4 border shadow-sm mb-3" v-else-if="request">
                  <div class="head d-flex align-items-center justify-content-between">
                    <div class="requestId d-flex align-items-center gap-2">
                      <div
                        class="icon d-flex align-items-center justify-content-center rounded"
                        style="background-color: #d9e4fd; color: #0138f5; width: 35px; height: 35px"
                      >
                        <i class="bi bi-receipt-cutoff fs-5"></i>
                      </div>
                      <div class="text">
                        طلب رقم:
                        <span class="reqId p-1 rounded-3 fw-bold" style="background-color: #d9e4fd"
                          >#{{ String(request?._id).substring(0, 10) }}</span
                        >
                      </div>
                    </div>
                    <div class="backToRequests">
                      <router-link
                        :to="{ name: 'MyRequestsPage' }"
                        class="d-flex align-items-center gap-2 text-decoration-none btn fw-bold"
                        style="background-color: #d9e4fd; color: #0040f6"
                      >
                        <div class="text">العودة الى طلباتي</div>
                        <div class="icon mt-1"><i class="bi bi-arrow-left"></i></div>
                      </router-link>
                    </div>
                  </div>

                  <hr />

                  <div class="requestTitle d-flex align-items-center gap-3">
                    <div
                      class="icon d-flex align-items-center justify-content-center rounded-3"
                      style="width: 60px; height: 60px; background-color: #dee9fe; color: #003dec"
                    >
                      <i class="bi bi-wifi fs-2"></i>
                    </div>
                    <div class="text">
                      <h3 class="title m-0 mb-1">{{ request?.title }}</h3>
                      <div class="text-muted small fw-bold">طلب دعم تقني</div>
                    </div>
                  </div>

                  <hr />

                  <div class="statusAndPriority d-flex align-items-center justify-content-evenly">
                    <div class="status">
                      <div class="title mb-2">حالة الطلب</div>
                      <div class="reqStatus">
                        <div
                          class="status d-flex align-items-center gap-2 py-1 px-4 rounded-3"
                          :class="request?.status"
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
                    </div>
                    <div class="vr mx-3"></div>
                    <div class="priority">
                      <div class="title mb-2">الأولوية</div>
                      <div class="reqPriority">
                        <div
                          class="priority d-flex align-items-center gap-2 py-1 px-4 rounded-3"
                          :class="request?.priority"
                        >
                          <div class="icon">
                            <i
                              class="bi"
                              :class="
                                request?.priority === 'low'
                                  ? 'bi-leaf'
                                  : request?.priority === 'medium'
                                    ? 'bi-bar-chart'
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
                    </div>
                  </div>

                  <hr />

                  <div class="problemDescription">
                    <div class="title d-flex align-items-center gap-2">
                      <div class="icon">
                        <i class="bi bi-file-text text-primary fs-5 fw-bold"></i>
                      </div>
                      <div class="text">وصف المشكلة</div>
                    </div>
                    <div class="description" style="color: #606685">{{ request?.description }}</div>
                  </div>

                  <hr />

                  <div class="dates d-flex align-items-center justify-content-evenly">
                    <div class="createdAt">
                      <div class="title d-flex align-items-center gap-2 fw-bold">
                        <div class="icon"><i class="bi bi-calendar text-primary"></i></div>
                        <div class="text">تاريخ الإنشاء</div>
                      </div>
                      <div class="date" style="color: #606685">
                        {{ formatDate(request?.createdAt) }} - {{ formatTime(request?.createdAt) }}
                      </div>
                    </div>
                    <div class="vr"></div>
                    <div class="updatedAt">
                      <div class="title d-flex align-items-center gap-2 fw-bold">
                        <div class="icon"><i class="bi bi-repeat text-primary"></i></div>
                        <div class="text">آخر تحديث</div>
                      </div>
                      <div class="date" style="color: #606685">
                        {{ formatDate(request?.updatedAt) }} - {{ formatTime(request?.updatedAt) }}
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  class="comments p-3 bg-white rounded-4 border shadow-sm"
                  v-if="request && !isLoading && !errorTitle"
                >
                  <div class="header d-flex align-items-center gap-3">
                    <div class="icon"><i class="bi bi-chat-dots text-primary fs-5"></i></div>
                    <div class="title">
                      <h5 class="m-0 mb-1">التعليقات ({{ commentsArr.length }})</h5>
                      <div class="note small m-0" style="color: #737998">
                        تواصل مع فريق الدعم بخصوص طلبك
                      </div>
                    </div>
                  </div>

                  <div class="commentsContainer my-2" v-if="isLoadingComment">
                    <div
                      v-for="n in 3"
                      :key="n"
                      class="comment-skeleton d-flex align-items-center gap-3 p-2 rounded-3 mb-2 position-relative"
                    >
                      <div class="skeleton-icon"></div>

                      <div class="flex-grow-1 skeleton-body">
                        <div class="skeleton-name mb-2"></div>
                        <div class="skeleton-text"></div>
                      </div>

                      <div class="skeleton-date"></div>
                    </div>
                  </div>

                  <div
                    class="errorState text-center py-3 my-3 rounded-3"
                    v-else-if="!isLoadingComment && getCommentErrorTitle"
                    style="background-color: #feeded"
                  >
                    <div class="icon" style="color: #cc313c">
                      <i class="bi bi-exclamation-circle fs-1"></i>
                    </div>
                    <h4 class="fw-bold title" style="color: #54011a">{{ getCommentErrorTitle }}</h4>
                    <div class="details" style="color: #6b0020">{{ getCommentErrorMsg }}</div>
                    <button
                      class="btn btn-outline-primary d-flex align-items-center justify-content-center text-center mx-auto gap-2"
                      @click.prevent="getCommentsFunc"
                      v-if="getCommentStatus >= 500 || !getCommentStatus"
                    >
                      <div class="icon"><i class="bi bi-repeat"></i></div>
                      <div class="text">إعادة المحاولة</div>
                    </button>
                  </div>

                  <div
                    class="emptyState text-center py-3 my-3 rounded-3"
                    v-else-if="!isLoadingComment && commentsArr.length === 0"
                    style="background-color: #ecf2fd"
                  >
                    <div
                      class="icon d-flex align-items-center justify-content-center mx-auto rounded-pill"
                      style="width: 75px; height: 75px; background-color: #d0e1fe"
                    >
                      <i class="bi bi-chat-left-dots fs-1 text-primary"></i>
                    </div>
                    <h4 class="fw-bold title">لا توجد تعليقات بعد</h4>
                    <div class="details">كن أول من يضيف تعليقاً على هذا الطلب</div>
                  </div>

                  <div
                    class="commentsContainer my-2"
                    v-else-if="!isLoadingComment && commentsArr.length > 0"
                    style="max-height: 250px; overflow: auto"
                  >
                    <div
                      class="comment d-flex align-items-center justify-content-between gap-3 p-2 rounded-3 mb-2 position-relative"
                      :style="{
                        background:
                          String(comment.employeeId) === String(request.employeeId)
                            ? '#e4eefe'
                            : '#f0f0f4',
                      }"
                      v-for="comment of commentsArr"
                      :key="comment._id"
                    >
                      <div
                        class="icon rounded-pill d-flex align-items-center justify-content-center border"
                        style="width: 35px; height: 35px"
                        :style="{
                          backgroundColor:
                            String(comment.employeeId) === String(request.employeeId)
                              ? '#cadcfe'
                              : '#e0e0e0',
                        }"
                      >
                        <i
                          class="bi fs-4 text-primary"
                          :class="
                            String(comment.employeeId) === String(request.employeeId)
                              ? 'bi-person-fill'
                              : 'bi-headset'
                          "
                        ></i>
                      </div>
                      <div class="body flex-grow-1">
                        <div class="speeker fw-bold">
                          {{
                            String(comment.employeeId) === String(request.employeeId)
                              ? 'أنت'
                              : 'فريق الدعم'
                          }}
                        </div>
                        <div class="content" style="color: #3d4a66">
                          {{ comment.body }}
                        </div>
                      </div>
                      <div
                        class="date position-absolute small fw-bold"
                        style="color: #616a87; left: 8px; top: 6px"
                      >
                        {{ formatDate(comment.createdAt) }} - {{ formatTime(comment.createdAt) }}
                      </div>
                    </div>
                  </div>

                  <hr />
                  <div class="addComment">
                    <div class="mb-2">
                      <label for="addComment" class="form-label fw-bold">إضافة تعليق</label>
                      <input
                        type="text"
                        class="form-control"
                        id="addComment"
                        placeholder="اكتب تعليقك هنا..."
                        dir="rtl"
                        v-model="commentContent"
                        :disabled="isSubmittingComment"
                      />
                    </div>
                    <div class="sendComment mainBtn">
                      <button
                        class="btn d-flex align-items-center justify-content-center gap-2 text-light ms-auto"
                        style="background-color: #0d4dc1"
                        @click.prevent="createCommentFunc"
                        :disabled="
                          isSubmittingComment ||
                          isLoadingComment ||
                          getCommentErrorTitle ||
                          !commentContent.trim()
                        "
                      >
                        <div class="icon"><i class="bi bi-send"></i></div>
                        <div class="text">
                          {{ isSubmittingComment ? 'جارِ الإرسال...' : 'إرسال التعليق' }}
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div class="col-lg-4">
                <div
                  class="bg-white rounded-4 border shadow-sm"
                  style="position: sticky !important; top: 15px !important"
                >
                  <div class="image">
                    <img
                      :src="requestDetailsImg"
                      class="img-fluid"
                      style="border-top-left-radius: 15px; border-top-right-radius: 15px"
                      alt="Create Request Img"
                    />
                  </div>
                  <div class="p-3">
                    <div class="advices">
                      <h4>راجع تفاصيل طلبك</h4>
                      <p class="small" style="color: #7e8ca4">
                        اطلع على جميع المعلومات المتعلقة بهذا الطلب بشكل مُفصل.
                      </p>
                    </div>

                    <div class="tips border-top pt-2">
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
                          <i class="bi bi-clock fs-5"></i>
                        </div>
                        <div class="text">
                          <h6 class="m-0 mb-1">عرض الحالة الحالية</h6>
                          <p class="m-0 small text-muted">تعرف على حالة طلبك الحالية.</p>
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
                          <h6 class="m-0 mb-1">مراجعة وصف المشكلة</h6>
                          <p class="m-0 small text-muted">
                            اطلع على الوصف الكامل للمشكلة المبلغ عنها.
                          </p>
                        </div>
                      </div>
                      <div class="tip d-flex align-items-center gap-3">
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
                          <h6 class="m-0 mb-1">التحقق من التواريخ</h6>
                          <p class="m-0 small text-muted">راجع تاريخ إنشاء الطلب وآخر تحديث له.</p>
                        </div>
                      </div>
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
import { useRoute } from 'vue-router'
import { onMounted, ref } from 'vue'
import { getRequest } from '@/services/requestService'
import requestDetailsImg from '@/assets/ReqDetailsImg.png'
import errStateReqDetailsImg from '@/assets/errStateReqDetailsImg.png'
import { createComment, getComments } from '@/services/commentService'
import { toast } from 'vue-sonner'

// Define route Obj
const route = useRoute()

const requestId = route.params.requestId

const request = ref(null)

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

// Define var to store loading state
const isLoading = ref(true)

// Define var to store error
const errorTitle = ref('')
const errorMsg = ref('')
const status = ref(0)

// Function to handle with errors
const handleWithErrors = (error) => {
  status.value = error?.response?.status

  if (status.value === 400) {
    errorTitle.value = 'طلب غير صالح'
    errorMsg.value = 'رابط طلب الدعم غير صالح. يرجى العودة إلى قائمة طلباتك واختيار الطلب مرة أخرى.'
    return
  }
  if (status.value === 401) {
    errorTitle.value = 'انتهت جلسة تسجيل الدخول'
    errorMsg.value = 'يرجى تسجيل الدخول مرة أخرى لمتابعة استخدام المنصة.'
    return
  }

  if (status.value === 403) {
    errorTitle.value = 'لا تملك صلاحية الوصول'
    errorMsg.value = 'لا يمكنك عرض تفاصيل هذا الطلب، لأنه ليس ضمن طلبات الدعم الخاصة بك.'
    return
  }

  if (status.value === 404) {
    errorTitle.value = 'لم يتم العثور على الطلب'
    errorMsg.value = 'الطلب الذي تبحث عنه غير موجود أو ربما تم حذفه.'
    return
  }

  if (status.value === 429) {
    errorTitle.value = 'محاولات كثيرة'
    errorMsg.value = 'لقد أجريت عدداً كبيراً من المحاولات. يرجى الانتظار قليلاً قبل إعادة المحاولة.'
    return
  }

  if (status.value >= 500) {
    errorTitle.value = 'حدث خطأ غير متوقع'
    errorMsg.value = 'تعذر تحميل تفاصيل الطلب حالياً. يرجى المحاولة مرة أخرى لاحقاً.'
    return
  }

  errorTitle.value = 'تعذر الاتصال بالخادم'
  errorMsg.value = 'تحقق من اتصالك بالإنترنت وحاول مرة أخرى.'
}

// Function to get request
const getRequestFunc = async () => {
  try {
    isLoading.value = true
    errorTitle.value = ''
    errorMsg.value = ''
    status.value = 0

    const response = await getRequest(requestId)
    request.value = response.request
    if (request.value) getCommentsFunc()
  } catch (error) {
    handleWithErrors(error)
  } finally {
    isLoading.value = false
  }
}

// Define arr to store comments
const commentsArr = ref([])

// Define comment Loading state
const isLoadingComment = ref(true)

// Define get comments error vars
const getCommentErrorTitle = ref('')
const getCommentErrorMsg = ref('')
const getCommentStatus = ref(0)

// Function to handle with get comments error
const handleWithGetCommentsErrors = (error) => {
  getCommentStatus.value = error?.response?.status

  if (getCommentStatus.value === 400) {
    getCommentErrorTitle.value = 'طلب غير صالح'
    getCommentErrorMsg.value = 'تعذر عرض التعليقات بسبب عدم صلاحية الطلب.'
    return
  }

  if (getCommentStatus.value === 403) {
    getCommentErrorTitle.value = 'لا تملك صلاحية الوصول'
    getCommentErrorMsg.value = 'لا يمكنك الاطلاع على تعليقات هذا الطلب.'
    return
  }

  if (getCommentStatus.value === 404) {
    getCommentErrorTitle.value = 'الطلب غير موجود'
    getCommentErrorMsg.value = 'لم يتم العثور على الطلب المرتبط بهذه التعليقات.'
    return
  }

  if (getCommentStatus.value === 429) {
    getCommentErrorTitle.value = 'محاولات كثيرة'
    getCommentErrorMsg.value = 'يرجى الانتظار قليلاً قبل إعادة المحاولة.'
    return
  }

  if (getCommentStatus.value >= 500) {
    getCommentErrorTitle.value = 'تعذر تحميل التعليقات'
    getCommentErrorMsg.value = 'حدث خطأ أثناء تحميل التعليقات. يرجى المحاولة مرة أخرى.'
    return
  }

  getCommentErrorTitle.value = 'تعذر الاتصال بالخادم'
  getCommentErrorMsg.value = 'تحقق من اتصالك بالإنترنت وحاول مرة أخرى.'
}

// Function to get comments
const getCommentsFunc = async () => {
  isLoadingComment.value = true
  getCommentErrorTitle.value = ''
  getCommentErrorMsg.value = ''
  try {
    const response = await getComments(requestId)
    commentsArr.value = response.comments
  } catch (error) {
    handleWithGetCommentsErrors(error)
  } finally {
    isLoadingComment.value = false
  }
}

// Define var to store body of comment
const commentContent = ref('')

// Function to handle with create comment error
const handleWithCreateCommentErrors = (error) => {
  const status = error?.response?.status

  if (status === 400) return toast.error('محتوى التعليق غير صالح.')
  if (status === 403) return toast.error('لا تملك صلاحية إضافة تعليق على هذا الطلب.')
  if (status === 404) return toast.error('لم يتم العثور على الطلب.')
  if (status === 409) return toast.error('لا يمكن إضافة التعليق في الحالة الحالية للطلب.')
  if (status === 429) return toast.error('يرجى الانتظار قليلاً قبل إرسال تعليق آخر.')
  if (status >= 500) return toast.error('تعذر إرسال التعليق. يرجى المحاولة مرة أخرى.')

  toast.error('تحقق من اتصالك بالإنترنت وحاول مرة أخرى.')
}

// Define loading state to create comment
const isSubmittingComment = ref(false)

// Function to create comment
const createCommentFunc = async () => {
  if (isSubmittingComment.value || isLoadingComment.value || getCommentErrorTitle.value) return

  const trimmedCommentContent = commentContent.value.trim()

  if (!trimmedCommentContent) return toast.error('لا يمكن كتابة تعليق فارغ.')

  isSubmittingComment.value = true
  try {
    const response = await createComment(requestId, trimmedCommentContent)

    toast.success('تم إضافة تعليقك إلى الطلب.')
    commentContent.value = ''

    commentsArr.value.push(response.comment)
  } catch (error) {
    handleWithCreateCommentErrors(error)
  } finally {
    isSubmittingComment.value = false
  }
}

onMounted(async () => {
  await getRequestFunc()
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
.backToRequests {
  a {
    transition: 0.3s;
    &:hover {
      background-color: #c1d7ff !important;
    }
  }
}
</style>

<style lang="scss">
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

.priority.low {
  background-color: #e7f5ee;
  color: #198754;
}

.priority.medium {
  background-color: #e5edff;
  color: #0d6efd;
}

.priority.high {
  background-color: #fff0d2;
  color: #f0a500;
}

.priority.urgent {
  background-color: #fce4e7;
  color: #dc3545;
}

@media (max-width: 767px) {
  .requestId {
    span {
      display: block !important;
      font-size: 13px;
      margin-top: 5px;
    }
  }
  .backToRequests {
    a {
      font-size: 14px !important;
    }
  }
  .createdAt,
  .updatedAt {
    .title {
      font-size: 14px !important;
    }
    .date {
      font-size: 12px !important;
    }
  }
}

// Skelton

.skeleton {
  position: relative;
  overflow: hidden;
  background-color: #e9edf5;
  border-radius: 6px;
}

.skeleton::after {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.75), transparent);
  animation: skeleton-loading 1.5s infinite;
}

@keyframes skeleton-loading {
  100% {
    left: 100%;
  }
}

.skeleton-icon {
  width: 35px;
  height: 35px;
  border-radius: 6px;
}

.skeleton-title-icon {
  width: 60px;
  height: 60px;
  border-radius: 10px;
  flex-shrink: 0;
}

.skeleton-small-icon {
  width: 20px;
  height: 20px;
}

.skeleton-text {
  height: 14px;
  border-radius: 5px;
}

.skeleton-button {
  width: 145px;
  height: 38px;
  border-radius: 8px;
}

.skeleton-badge {
  width: 125px;
  height: 32px;
  border-radius: 8px;
}

.skeleton-line {
  width: 100%;
  height: 13px;
  border-radius: 5px;
}

@media (max-width: 576px) {
  .skeleton-button {
    width: 110px;
  }

  .skeleton-badge {
    width: 100px;
  }

  .skeleton-wrapper {
    padding: 12px !important;
  }
}

/* Comment Skeleton */
.comment-skeleton {
  background: #f0f0f4;
  min-height: 75px;
  overflow: hidden;
}

/* Icon */
.skeleton-icon {
  width: 35px;
  height: 35px;
  min-width: 35px;
  border-radius: 50%;
  background: #dedfe5;
}

/* Body */
.skeleton-body {
  padding-top: 12px;
}

.skeleton-name {
  width: 85px;
  height: 13px;
  border-radius: 5px;
  background: #dedfe5;
}

.skeleton-text {
  width: 75%;
  height: 12px;
  border-radius: 5px;
  background: #dedfe5;
}

/* Date */
.skeleton-date {
  position: absolute;
  left: 8px;
  top: 8px;
  width: 90px;
  height: 10px;
  border-radius: 5px;
  background: #dedfe5;
}

/* Shimmer Animation */
.comment-skeleton,
.skeleton-icon,
.skeleton-name,
.skeleton-text,
.skeleton-date {
  background-image: linear-gradient(90deg, #e5e6eb 25%, #f5f5f7 50%, #e5e6eb 75%);
  background-size: 200% 100%;
  animation: skeleton-loading 1.5s infinite linear;
}

@keyframes skeleton-loading {
  from {
    background-position: 200% 0;
  }
  to {
    background-position: -200% 0;
  }
}
</style>
