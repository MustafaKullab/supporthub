<template>
  <section class="CreateRequest">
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
                  <i class="bi bi-file-earmark-plus fs-4"></i>
                </div>
                <div class="text">
                  <h2 class="m-0 mb-1">إنشاء طلب دعم جديد</h2>
                  <p class="m-0 fw-bold" style="color: #78859d">
                    اكتب تفاصيل المشكلة التي تواجهها لمساعدتك بأفضل شكل ممكن.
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
                <div class="detailsSection p-3 bg-white rounded-4 border shadow-sm">
                  <div class="title d-flex align-items-center gap-3">
                    <div
                      class="icon d-flex align-items-center justify-content-center rounded-3"
                      style="width: 30px; height: 30px; background-color: #d2e2ff; color: #0d4dc1"
                    >
                      <i class="bi bi-card-text"></i>
                    </div>
                    <div class="text">
                      <h6 class="m-0 mb-1">تفاصيل الطلب</h6>
                      <p class="m-0" style="color: #78859d">الحقول المُعلّمة بالنجمة مطلوبة.</p>
                    </div>
                  </div>

                  <hr />
                  <form @submit.prevent="sendRequest">
                    <div class="mb-3">
                      <label for="title" class="form-label d-flex align-items-center gap-2 fw-bold">
                        <div class="text">عنوان الطلب</div>
                        <div class="star" style="color: red">*</div>
                      </label>
                      <input
                        type="text"
                        class="form-control"
                        :class="titleError ? 'is-invalid' : ''"
                        aria-describedby="title"
                        id="title"
                        placeholder="مثلاً: مشكلة في الاتصال بالإنترنت"
                        style="background-color: #fbfdff"
                        v-model="title"
                      />
                      <div id="title" class="invalid-feedback">{{ titleError }}</div>
                    </div>
                    <div class="mb-3">
                      <label
                        for="description"
                        class="form-label d-flex align-items-center gap-2 fw-bold"
                      >
                        <div class="text">وصف المشكلة</div>
                        <div class="star" style="color: red">*</div>
                      </label>
                      <textarea
                        type="text"
                        class="form-control"
                        :class="descError ? 'is-invalid' : ''"
                        id="description"
                        placeholder="اشرح المشكلة التي تواجهها بالتفصيل، ومتى بدأت معك..."
                        style="
                          background-color: #fbfdff;
                          box-shadow: none;
                          resize: none;
                          min-height: 120px;
                        "
                        v-model="description"
                      />
                      <div id="description" class="invalid-feedback">{{ descError }}</div>

                      <div class="d-flex align-items-center justify-content-between small mt-2">
                        <div class="describe">
                          يجب أن يحتوي الوصف على
                          <span class="fw-bold" style="color: #0d4dc1">15 حرفاً</span> على الأقل
                        </div>
                        <div class="lettersCount">
                          <span :style="{ color: description.length < 15 ? '#B91C1C' : '#15803D' }">
                            {{ description.length }}
                          </span>
                          حرف
                        </div>
                      </div>
                    </div>

                    <div class="priority">
                      <label for="priority" class="mb-2 fw-bold">أولوية الطلب</label>

                      <div
                        class="d-flex flex-wrap align-items-center justify-content-between gap-1"
                      >
                        <div class="form-check p-0">
                          <label
                            class="form-check-label border p-2 text-center rounded position-relative"
                            style="width: 150px"
                            for="low"
                          >
                            <input
                              class="form-check-input position-absolute"
                              style="right: 35px"
                              type="radio"
                              name="inlineRadioOptions"
                              id="low"
                              value="low"
                              v-model="priority"
                            />
                            <div class="icon" style="color: #29a96e">
                              <i class="bi bi-leaf"></i>
                            </div>
                            <h6>منخفضة</h6>
                            <div class="small text-muted">غير عاجلة</div>
                          </label>
                        </div>
                        <div class="form-check p-0">
                          <label
                            class="form-check-label border p-2 text-center rounded position-relative"
                            style="width: 150px"
                            for="medium"
                          >
                            <input
                              class="form-check-input position-absolute"
                              style="right: 35px"
                              type="radio"
                              name="inlineRadioOptions"
                              id="medium"
                              value="medium"
                              v-model="priority"
                            />
                            <div class="icon" style="color: #0d4dc1">
                              <i class="bi bi-bar-chart-fill"></i>
                            </div>
                            <h6>متوسطة</h6>
                            <div class="small text-muted">افتراضية</div>
                          </label>
                        </div>
                        <div class="form-check p-0">
                          <label
                            class="form-check-label border p-2 text-center rounded position-relative"
                            style="width: 150px"
                            for="high"
                          >
                            <input
                              class="form-check-input position-absolute"
                              style="right: 35px"
                              type="radio"
                              name="inlineRadioOptions"
                              id="high"
                              value="high"
                              v-model="priority"
                            />
                            <div class="icon" style="color: #ef9a19">
                              <i class="bi bi-flag"></i>
                            </div>
                            <h6>عالية</h6>
                            <div class="small text-muted">تحتاج اهتماماًَ</div>
                          </label>
                        </div>

                        <div class="form-check p-0">
                          <label
                            class="form-check-label border p-2 text-center rounded position-relative"
                            style="width: 150px"
                            for="urgent"
                          >
                            <input
                              class="form-check-input position-absolute"
                              style="right: 35px"
                              type="radio"
                              name="inlineRadioOptions"
                              id="urgent"
                              value="urgent"
                              v-model="priority"
                            />
                            <div class="icon" style="color: #e65463">
                              <i class="bi bi-fire"></i>
                            </div>
                            <h6>عاجلة</h6>
                            <div class="small text-muted">أولوية قصوى</div>
                          </label>
                        </div>
                      </div>
                    </div>
                    <hr />

                    <div class="buttons d-flex align-items-center gap-2 mt-auto">
                      <div class="sendReq mainBtn">
                        <button
                          class="btn text-light mainBtn"
                          style="background-color: #0d4dc1"
                          type="submit"
                          :disabled="isLoading"
                        >
                          <div v-if="isLoading">جار الإرسال...</div>
                          <div v-else class="d-flex align-items gap-2">
                            <div class="icon"><i class="bi bi-send"></i></div>
                            <div class="text">إرسال الطلب</div>
                          </div>
                        </button>
                      </div>
                      <div class="cancel">
                        <button @click.prevent="clearInputs" class="btn btn-light border">
                          إلغاء
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
              <div class="col-lg-4">
                <div class="bg-white rounded-4 border shadow-sm">
                  <div class="image">
                    <img
                      :src="createReqImg"
                      class="img-fluid"
                      style="border-top-left-radius: 15px; border-top-right-radius: 15px"
                      alt="Create Request Img"
                    />
                  </div>
                  <div class="p-3">
                    <div class="advices">
                      <h4>نصائح لطلب دعم واضح</h4>
                      <p class="small" style="color: #7e8ca4">
                        التفاصيل الدقيقة بتساعد فريق الدعم يفهم مشكلتك ويتعامل معها بشكل أفضل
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
                          <i class="bi bi-text-left fs-5"></i>
                        </div>
                        <div class="text">
                          <h6 class="m-0 mb-1">اكتب عنواناً واضحاً</h6>
                          <p class="m-0 small text-muted">عنوان مختصر يوضح طبيعة المشكلة.</p>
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
                          <i class="bi bi-card-text fs-5"></i>
                        </div>
                        <div class="text">
                          <h6 class="m-0 mb-1">اشرح المشكلة بالتفصيل</h6>
                          <p class="m-0 small text-muted">اذكر ما يحدث ومتى بدأت المشكلة.</p>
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
                          <h6 class="m-0 mb-1">اختر الأولوية المُناسبة</h6>
                          <p class="m-0 small text-muted">حدد متى أهمية معالجة الطلب بالنسبة لك.</p>
                        </div>
                      </div>
                    </div>

                    <div
                      class="msg small p-2 rounded-3 border fw-bold"
                      style="
                        background-color: #edf4ff;
                        border-color: #dfecff !important;
                        color: #204b9d;
                      "
                    >
                      سيتم ربط الطلب بحسابك تلقائياً، وستكون حالته الأولية "مفتوح"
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
import createReqImg from '@/assets/createReqImg.png'
import { ref, watch } from 'vue'
import { createRequest } from '@/services/requestService'
import { toast } from 'vue-sonner'
import router from '@/router'

const title = ref('')
const description = ref('')
const priority = ref('medium')

// Define loading state
const isLoading = ref(false)

// Define errors
const titleError = ref('')
const descError = ref('')

watch(title, () => {
  titleError.value = ''
})

watch(description, () => {
  descError.value = ''
})

// Function to handle with errors
const getCreateReqError = (error) => {
  if (!error?.response) return toast.error('تعذّر الاتصال بالخادم. تحقق من اتصالك بالإنترنت.')

  const status = error?.response?.status

  if (status === 400) {
    return toast.error('يرجى مراجعة بيانات الطلب والتأكد من صحتها.')
  }

  if (status === 401) {
    router.push({ name: 'Login' })
    return toast.error('انتهت جلسة تسجيل الدخول. يُرجى تسجيل الدخول مجدداً.')
  }

  if (status === 403) {
    return toast.error('ليس لديك صلاحية لتنفيذ هذه العملية.')
  }

  if (status === 429) {
    return toast.warning('لقد أرسلت طلبات كثيرة. يُرجى الانتظار قليلاً.')
  }

  if (status === 500) {
    return toast.error('حدث خطأ أثناء إنشاء الطلب. يُرجى المحاولة لاحقاً.')
  }

  if (status === 503) {
    return toast.error('خدمة طلبات الدعم غير متاحة حالياً. حاول لاحقاً.')
  }

  return toast.error('تعذّر إرسال الطلب. يُرجى المحاولة لاحقاً.')
}

// Function to send request
const sendRequest = async () => {
  if (isLoading.value) return

  const cleanTitle = title.value.trim()
  const cleanDescription = description.value.trim()

  titleError.value = ''
  descError.value = ''

  if (!cleanTitle) {
    titleError.value = 'يُرجى إدخال عنوان لطلب الدعم.'
  }

  if (!cleanDescription) {
    descError.value = 'يُرجى إدخال وصف للمشكلة.'
  } else if (cleanDescription.length < 15) {
    descError.value = 'يجب أن يحتوي الوصف على 15 حرفاً على الأقل.'
  }

  if (titleError.value || descError.value) return

  isLoading.value = true

  try {
    await createRequest(title.value, description.value, priority.value)

    toast.success('تم إرسال طلب الدعم بنجاح!')
    clearInputs()
  } catch (error) {
    getCreateReqError(error)
  } finally {
    isLoading.value = false
  }
}

// Function to clear inputs
const clearInputs = () => {
  title.value = ''
  description.value = ''
  priority.value = 'medium'
}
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
</style>
