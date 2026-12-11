<template>
  <section class="RequestDetailsAdmin min-vh-100">
    <AdminTopBar />
    <div class="container py-4">
      <div class="content">
        <div
          class="header d-flex flex-column flex-md-row gap-3 align-items-center justify-content-between"
        >
          <div class="title d-flex align-items-center gap-3">
            <div
              class="icon d-flex align-items-center justify-content-center rounded-3"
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
          <div class="backToRequests">
            <router-link
              :to="{ name: 'AdminRequests' }"
              class="text-decoration-none d-flex align-items-center gap-2 btn"
              ><div class="icon" style="margin-top: 3px"><i class="bi bi-arrow-right"></i></div>
              <div class="text">العودة إلى جميع الطلبات</div></router-link
            >
          </div>
        </div>

        <div class="row my-3 skeleton-wrapper" v-if="isLoading">
          <div class="col-lg-8 mb-3 mb-lg-0">
            <div class="p-3 bg-white rounded-3 border shadow-sm">
              <div class="d-flex align-items-center justify-content-between">
                <div class="d-flex align-items-center gap-3">
                  <div class="skeleton skeleton-title-icon"></div>

                  <div>
                    <div class="skeleton skeleton-text mb-2" style="width: 220px"></div>
                    <div class="skeleton skeleton-text" style="width: 80px"></div>
                  </div>
                </div>

                <div class="text-end">
                  <div class="skeleton skeleton-text mb-2" style="width: 65px"></div>
                  <div class="skeleton skeleton-text" style="width: 85px; height: 30px"></div>
                </div>
              </div>

              <hr />

              <div class="requestDetails d-flex align-items-center justify-content-between gap-2">
                <div class="flex-fill">
                  <div class="skeleton skeleton-text mb-3" style="width: 75px"></div>
                  <div class="d-flex align-items-center gap-2">
                    <div class="skeleton skeleton-icon"></div>
                    <div class="skeleton skeleton-text" style="width: 100px"></div>
                  </div>
                </div>

                <div class="vr mx-2"></div>

                <div class="flex-fill">
                  <div class="skeleton skeleton-text mb-3" style="width: 45px"></div>
                  <div class="skeleton skeleton-badge"></div>
                </div>

                <div class="vr mx-2"></div>

                <div class="flex-fill">
                  <div class="skeleton skeleton-text mb-3" style="width: 55px"></div>
                  <div class="skeleton skeleton-badge"></div>
                </div>
              </div>

              <hr />

              <div class="problemDesc">
                <div class="d-flex align-items-center gap-2 mb-3">
                  <div class="skeleton skeleton-small-icon"></div>
                  <div class="skeleton skeleton-text" style="width: 120px; height: 18px"></div>
                </div>

                <div class="skeleton skeleton-description"></div>
              </div>

              <hr />

              <div class="dates d-flex align-items-center justify-content-between gap-3">
                <div class="flex-fill">
                  <div class="d-flex align-items-center gap-2 mb-3">
                    <div class="skeleton skeleton-small-icon"></div>
                    <div class="skeleton skeleton-text" style="width: 100px"></div>
                  </div>
                  <div class="skeleton skeleton-line" style="width: 180px"></div>
                </div>

                <div class="vr"></div>

                <div class="flex-fill">
                  <div class="d-flex align-items-center gap-2 mb-3">
                    <div class="skeleton skeleton-small-icon"></div>
                    <div class="skeleton skeleton-text" style="width: 100px"></div>
                  </div>
                  <div class="skeleton skeleton-line" style="width: 180px"></div>
                </div>
              </div>
            </div>
          </div>

          <div class="col-lg-4">
            <div class="p-3 bg-white rounded-3 border shadow-sm h-100">
              <div class="d-flex align-items-center gap-2">
                <div class="skeleton skeleton-icon"></div>

                <div class="flex-fill">
                  <div class="skeleton skeleton-text mb-2" style="width: 160px; height: 18px"></div>
                  <div class="skeleton skeleton-text" style="width: 190px"></div>
                </div>
              </div>

              <hr />

              <div class="mb-4">
                <div class="skeleton skeleton-text mb-3" style="width: 100px"></div>
                <div class="skeleton skeleton-badge"></div>
              </div>

              <div class="mb-3">
                <div class="skeleton skeleton-text mb-3" style="width: 100px"></div>

                <div class="skeleton skeleton-line" style="height: 38px"></div>

                <div class="skeleton skeleton-text mt-3" style="width: 85%"></div>
              </div>

              <div class="skeleton skeleton-button w-100"></div>
            </div>
          </div>
        </div>

        <div
          class="errorState p-3 rounded-3 border shadow-sm text-center mx-auto my-5"
          style="background-color: #f6f9fd"
          v-else-if="!isLoading && getReqErrTitle"
        >
          <div class="image"><img :src="cloudError" alt="Error" style="width: 260px" /></div>
          <div class="titleAndDesc">
            <h2 class="title fw-bold">{{ getReqErrTitle }}</h2>
            <div class="desc fw-bold fs-5" style="color: #5e6b89">{{ getReqErrDesc }}</div>
          </div>
          <div class="buttons d-flex align-items-center gap-2 justify-content-center mt-4 mb-2">
            <div class="retryButton mainBtn" v-if="!getReqErrStatus || getReqErrStatus >= 500">
              <button
                class="btn d-flex align-items-center gap-2 text-light"
                style="background-color: #0d4dc1"
                @click.prevent="getRequestById"
              >
                <div class="icon"><i class="bi bi-arrow-repeat"></i></div>
                <div class="text">إعادة المحاولة</div>
              </button>
            </div>
            <div class="backToRequests">
              <router-link
                :to="{ name: 'AdminRequests' }"
                class="text-decoration-none d-flex align-items-center gap-2 btn"
              >
                <div class="text">العودة إلى جميع الطلبات</div>
                <div class="icon" style="margin-top: 3px"><i class="bi bi-arrow-left"></i></div>
              </router-link>
            </div>
          </div>
        </div>

        <div class="row my-3" v-else>
          <div class="col-lg-8 mb-3 mb-lg-0">
            <div class="p-3 bg-white rounded-3 border shadow-sm">
              <div class="header d-flex align-items-center justify-content-between">
                <div class="title d-flex align-items-center gap-3">
                  <div
                    class="icon d-flex align-items-center justify-content-center rounded-3"
                    style="width: 40px; height: 40px; background-color: #d2e2ff; color: #0d4dc1"
                  >
                    <i class="bi bi-file-text fs-5"></i>
                  </div>
                  <div class="text">
                    <h4 class="m-0 mb-1">{{ request?.title }}</h4>
                    <p class="m-0 small" style="color: #78859d">طلب دعم</p>
                  </div>
                </div>
                <div class="requestNumber">
                  <div class="title mb-1" style="color: #78859d">رقم الطلب</div>
                  <div
                    class="requestNum px-2 py-1 rounded-3 border"
                    style="background-color: #f2f5fa"
                  >
                    #{{ String(request?._id).substring(0, 10) }}
                  </div>
                </div>
              </div>

              <hr />

              <div class="requestDetails d-flex align-items-center justify-content-between">
                <div class="employeeName flex-fill">
                  <div class="title mb-2" style="color: #929caf">صاحب الطلب</div>
                  <div class="d-flex align-items-center gap-2">
                    <div
                      class="icon d-flex align-items-center justify-content-center rounded-pill"
                      style="background-color: #eef3fd; width: 30px; height: 30px"
                    >
                      <i class="bi bi-person text-primary"></i>
                    </div>
                    <div class="name fw-bold">{{ request?.employeeId?.name || 'موظف' }}</div>
                  </div>
                </div>
                <div class="vr mx-2"></div>
                <div class="requestStatus flex-fill">
                  <div class="title mb-2" style="color: #929caf">الحالة</div>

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
                <div class="vr mx-2"></div>

                <div class="requestPriority flex-fill">
                  <div class="title mb-2" style="color: #929caf">الأولوية</div>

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
              </div>

              <hr />

              <div class="problemDesc">
                <div class="title d-flex align-items-center gap-2 fs-5">
                  <div class="icon"><i class="bi bi-file-text text-primary"></i></div>
                  <div class="text fw-bold">وصف المشكة</div>
                </div>

                <div
                  class="desc p-2 mt-2 rounded-3 border"
                  style="
                    background-color: #f6f8fc;
                    color: #52617b;
                    max-height: 100px;
                    overflow: auto;
                  "
                >
                  {{ request?.description }}
                </div>
              </div>

              <hr />

              <div class="dates d-flex align-items-center justify-content-between gap-3">
                <div class="createdAt flex-fill">
                  <div class="title d-flex align-items-center gap-2 fw-bold">
                    <div class="icon"><i class="bi bi-calendar text-primary"></i></div>
                    <div class="text">تاريخ الإنشاء</div>
                  </div>
                  <div class="date" style="color: #606685">
                    {{ formatDate(request?.createdAt) }} - {{ formatTime(request?.createdAt) }}
                  </div>
                </div>
                <div class="vr"></div>
                <div class="updatedAt flex-fill">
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
          </div>
          <div class="col-lg-4" v-if="request?.status !== 'closed'">
            <div class="p-3 bg-white rounded-3 border shadow-sm">
              <div class="header d-flex align-items-center gap-2">
                <div
                  class="icon rounded d-flex align-items-center justify-content-center"
                  style="width: 35px; height: 35px; background-color: #e8f0ff; color: #0d4dc1"
                >
                  <i class="bi bi-arrow-repeat fs-5"></i>
                </div>
                <div class="title">
                  <div class="fs-5 fw-bold">إدارة حالة الطلب</div>
                  <div class="small" style="color: #8994a9">تحديث الحالة وفق مراحل الطلب.</div>
                </div>
              </div>

              <hr />
              <div class="currentStatus mb-3">
                <div class="fw-bold mb-2">الحالة الحالية</div>
                <div
                  class="status d-flex align-items-center gap-2 py-1 px-3 rounded-2"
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

              <div class="newStatus">
                <div class="fw-bold mb-2">الحالة الجديدة</div>
                <select
                  class="form-select"
                  aria-label="Default select example"
                  v-model="selectedStatus"
                  :disabled="allowsStatus.length === 0 || isUpdating"
                >
                  <option disabled selected value="default">اختر الحالة المناسبة</option>
                  <option v-for="(status, i) of allowsStatus" :key="i" :value="status.key">
                    {{ status.val }}
                  </option>
                </select>
                <div class="allowsStatus small my-2" style="color: #8691a7">
                  الخيارات المتاحة:
                  <span v-for="status of allowsStatus" :key="status.key">{{ status.val }}, </span>
                  <span v-if="allowsStatus.length === 0" class="fw-bold text-dark">--</span>
                </div>
              </div>

              <div class="saveChangeBtn mainBtn">
                <button
                  class="btn d-flex align-items-center justify-content-center gap-2 w-100 text-light"
                  style="background-color: #0d4dc1"
                  :disabled="
                    allowsStatus.length === 0 || isUpdating || selectedStatus === 'default'
                  "
                  @click.prevent="updateStatusFunc"
                >
                  <div class="icon"><i class="bi bi-floppy"></i></div>
                  <div class="text">{{ isUpdating ? 'جارِ حفظ التغيير...' : 'حفظ التغيير' }}</div>
                </button>
              </div>
            </div>
          </div>
          <div class="col-lg-4" v-else>
            <div class="p-3 bg-white rounded-3 border">
              <div class="header d-flex align-items-center gap-2">
                <div
                  class="icon rounded d-flex align-items-center justify-content-center"
                  style="width: 35px; height: 35px; background-color: #e8f0ff; color: #0d4dc1"
                >
                  <i class="bi bi-arrow-repeat fs-5"></i>
                </div>
                <div class="title">
                  <div class="fs-5 fw-bold">إدارة حالة الطلب</div>
                  <div class="small" style="color: #8994a9">تحديث الحالة وفق مراحل الطلب.</div>
                </div>
              </div>

              <hr />
              <div class="currentStatus mb-3">
                <div class="fw-bold mb-2">الحالة الحالية</div>
                <div
                  class="status d-flex align-items-center gap-2 py-1 px-3 rounded-2"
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

              <div
                class="closedMsg p-3 rounded-3 text-center mb-3 border"
                style="background-color: #eff4fd"
              >
                <div
                  class="icon d-flex align-items-center justify-content-center rounded-pill mx-auto"
                  style="background-color: #dbe1eb; color: #4b586d; width: 60px; height: 60px"
                >
                  <i class="bi bi-lock fs-2 fw-bold"></i>
                </div>
                <div class="msg">
                  <h3 class="fw-bold">الطلب مغلق</h3>
                  <div class="" style="color: #555f72">هذا الطلب مغلق ولا يمكن تغيير حالته.</div>
                </div>
              </div>

              <div class="saveChangeBtn">
                <div
                  class="p-2 rounded border d-flex align-items-center justify-content-center gap-2 w-100"
                  style="background-color: #e1e6ed; color: #888d98"
                >
                  <div class="icon"><i class="bi bi-arrow-repeat"></i></div>
                  <div class="text">لا يمكن تغيير الحالة</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div v-if="!isLoading && !getReqErrTitle && request">
          <div class="comments p-3 bg-white border rounded-3" v-if="isLoadingComments">
            <div class="header d-flex align-items-center justify-content-between">
              <div class="title d-flex align-items-center gap-2">
                <div class="skeleton" style="width: 40px; height: 40px; border-radius: 6px"></div>

                <div class="text">
                  <div class="skeleton mb-2" style="width: 90px; height: 20px"></div>
                  <div class="skeleton" style="width: 230px; height: 13px"></div>
                </div>
              </div>

              <div class="skeleton" style="width: 110px; height: 35px; border-radius: 8px"></div>
            </div>

            <hr />

            <div class="commentsContainer" style="max-height: 300px; overflow: hidden">
              <div
                class="comment d-flex justify-content-between gap-3 p-2 rounded-3 mb-2 position-relative"
                v-for="item in 3"
                :key="item"
              >
                <div class="skeleton rounded-pill" style="width: 35px; height: 35px"></div>

                <div class="body flex-grow-1">
                  <div class="speeker d-flex align-items-center gap-2">
                    <div
                      class="skeleton"
                      :style="{ width: [100, 130, 90][(item - 1) % 3] + 'px', height: '16px' }"
                    ></div>

                    <div
                      class="skeleton"
                      style="width: 55px; height: 22px; border-radius: 5px"
                    ></div>
                  </div>

                  <div
                    class="skeleton p-2 mt-2 rounded-2 border"
                    :style="{
                      width: [100, 85, 95][(item - 1) % 3] + '%',
                      height: [55, 45, 65][(item - 1) % 3] + 'px',
                    }"
                  ></div>
                </div>

                <div
                  class="skeleton position-absolute"
                  style="width: 120px; height: 12px; left: 8px; top: 6px"
                ></div>
              </div>
            </div>

            <hr />

            <div class="addComment">
              <div class="skeleton mb-2" style="width: 100px; height: 18px"></div>

              <div class="d-flex align-items-center gap-2">
                <div class="input flex-fill">
                  <div class="skeleton" style="width: 100%; height: 38px; border-radius: 6px"></div>
                </div>

                <div class="mainBtn" style="width: fit-content">
                  <div
                    class="skeleton"
                    style="width: 115px; height: 38px; border-radius: 6px"
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <div
            class="errorState p-3 bg-white border rounded-3 shadow-sm"
            v-else-if="!isLoadingComments && commentTitleError"
          >
            <div class="header">
              <div class="title d-flex align-items-center gap-2">
                <div
                  class="icon d-flex align-items-center justify-content-center rounded"
                  style="width: 40px; height: 40px; background-color: #e8f0ff; color: #0d4dc1"
                >
                  <i class="bi bi-chat-left fs-5"></i>
                </div>
                <div class="text">
                  <h5 class="fw-bold m-0">التعليقات</h5>
                  <div class="describe small" style="color: #8994a9">
                    متابعة المحادثة بين الموظف وفريق الدعم.
                  </div>
                </div>
              </div>
            </div>
            <hr />
            <div class="text-center">
              <div class="image"><img :src="cloudError" alt="Error" style="width: 260px" /></div>
              <div class="titleAndDesc">
                <h2 class="title fw-bold">{{ commentTitleError }}</h2>
                <div class="desc fw-bold fs-5" style="color: #5e6b89">{{ commentDescError }}</div>
              </div>
              <div class="buttons d-flex align-items-center gap-2 justify-content-center mt-4 mb-2">
                <div
                  class="retryButton mainBtn"
                  v-if="!commentStatusError || commentStatusError >= 500"
                >
                  <button
                    class="btn d-flex align-items-center gap-2 text-light"
                    style="background-color: #0d4dc1"
                    @click.prevent="getCommentsFunc"
                  >
                    <div class="icon"><i class="bi bi-arrow-repeat"></i></div>
                    <div class="text">إعادة المحاولة</div>
                  </button>
                </div>
                <div class="backToRequests">
                  <router-link
                    :to="{ name: 'AdminRequests' }"
                    class="text-decoration-none d-flex align-items-center gap-2 btn"
                  >
                    <div class="text">العودة إلى جميع الطلبات</div>
                    <div class="icon" style="margin-top: 3px"><i class="bi bi-arrow-left"></i></div>
                  </router-link>
                </div>
              </div>
            </div>
          </div>

          <div class="comments p-3 bg-white border rounded-3" v-else>
            <div class="header d-flex align-items-center justify-content-between">
              <div class="title d-flex align-items-center gap-2">
                <div
                  class="icon d-flex align-items-center justify-content-center rounded"
                  style="width: 40px; height: 40px; background-color: #e8f0ff; color: #0d4dc1"
                >
                  <i class="bi bi-chat-left fs-5"></i>
                </div>
                <div class="text">
                  <h5 class="fw-bold m-0">التعليقات</h5>
                  <div class="describe small" style="color: #8994a9">
                    متابعة المحادثة بين الموظف وفريق الدعم.
                  </div>
                </div>
              </div>

              <div
                class="commentsCounter px-3 py-1 rounded-2 border"
                style="background-color: #e8f0ff; color: #0d4dc1"
              >
                {{ comments.length || 0 }} تعليقات
              </div>
            </div>

            <hr />

            <div
              class="commentsContainer"
              style="max-height: 300px; overflow: auto"
              v-if="comments.length > 0"
            >
              <div
                class="comment d-flex justify-content-between gap-3 p-2 rounded-3 mb-2 position-relative"
                v-for="comment of comments"
                :key="comment?._id"
              >
                <div
                  class="icon rounded-pill d-flex align-items-center justify-content-center border"
                  style="width: 35px; height: 35px"
                  :style="{
                    backgroundColor: comment?.employeeId?.role === 'admin' ? '#cadcfe' : '#e0e0e0',
                  }"
                >
                  <i
                    class="bi fs-4 text-primary"
                    :class="
                      comment?.employeeId?.role === 'employee' ? 'bi-person-fill' : 'bi-headset'
                    "
                  ></i>
                </div>
                <div class="body flex-grow-1">
                  <div class="speeker d-flex align-items-center gap-2">
                    <div class="name fw-bold">
                      {{
                        comment?.employeeId
                          ? comment?.employeeId?.role === 'employee'
                            ? comment?.employeeId?.name
                            : 'مسؤول النظام'
                          : 'غير معروف'
                      }}
                    </div>
                    <div
                      class="role px-2 p rounded"
                      :style="{
                        backgroundColor:
                          comment?.employeeId?.role === 'admin' ? '#d8e6ff' : '#e9edf3',
                        color: comment?.employeeId?.role === 'admin' ? '#1b58c5' : '#5a687f',
                      }"
                    >
                      {{ comment?.employeeId?.role === 'employee' ? 'موظف' : 'مسؤول' }}
                    </div>
                  </div>
                  <div
                    class="content p-2 mt-2 rounded-2 border"
                    style="color: #3d4a66"
                    :style="{
                      background: comment?.employeeId?.role === 'admin' ? '#e4eefe' : '#f0f0f4',
                    }"
                  >
                    {{ comment?.body }}
                  </div>
                </div>
                <div
                  class="date position-absolute small"
                  style="color: #78859d; left: 8px; top: 6px"
                >
                  {{ formatDate(comment?.createdAt) }} - {{ formatTime(comment?.createdAt) }}
                </div>
              </div>
            </div>

            <div class="emptyState p-3 bg-white border rounded-3 text-center" v-else>
              <div class="image">
                <img :src="noComments" style="width: 260px" alt="No Comments Yet" />
              </div>
              <div class="titleAndDesc">
                <h2 class="title fw-bold">لا توجد تعليقات بعد</h2>
                <div class="desc fw-bold fs-5" style="color: #5e6b89">
                  لم تتم إضافة أي تعليقات على هذا الطلب
                </div>
              </div>
            </div>
            <hr />

            <div class="addComment" v-if="request.status !== 'closed'">
              <div class="title fw-bold mb-2">إضافة تعليق</div>
              <div class="d-flex align-items-center gap-2">
                <div class="input flex-fill">
                  <input
                    type="text"
                    class="form-control"
                    placeholder="اكتب تعليقك هنا..."
                    v-model="commentContent"
                    :disabled="isCreating"
                  />
                </div>
                <div class="mainBtn" style="width: fit-content">
                  <button
                    class="btn d-flex align-items-center text-light"
                    style="background-color: #0d4dc1"
                    @click.prevent="createCommentFunc"
                    :disabled="isCreating"
                  >
                    <div class="text">{{ isCreating ? 'جارِ الإضافة...' : 'إضافة تعليق' }}</div>
                    <div class="icon"><i class="bi bi-send"></i></div>
                  </button>
                </div>
              </div>
            </div>
            <div
              class="closedStatus d-flex justify-content-center align-items-center gap-2 p-2 rounded-2"
              style="background-color: #e0e5ea; color: #546071"
              v-else
            >
              <div class="icon"><i class="bi bi-lock"></i></div>
              <div class="text">لا يمكن إضافة تعليق</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import AdminTopBar from '@/components/AdminTopBar.vue'
import { getRequest, updateStatus } from '@/services/requestService'
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { toast } from 'vue-sonner'
import cloudError from '@/assets/CloudErrorImg.png'
import noComments from '@/assets/noComments.png'
import { createComment, getComments } from '@/services/commentService'

// Define route Obj
const route = useRoute()

// define var to store request ID
const requestId = route.params.requestId

// define var to store request
const request = ref(null)

// define loading state
const isLoading = ref(true)

const getReqErrTitle = ref('')
const getReqErrDesc = ref('')
const getReqErrStatus = ref(500)

// Function to handle with get request error
const handleGetRequestError = (error) => {
  getReqErrStatus.value = error?.response?.status

  if (getReqErrStatus.value === 400) {
    getReqErrTitle.value = 'طلب غير صالح'
    getReqErrDesc.value = 'معرّف طلب الدعم غير صالح.'
    return
  }

  if (getReqErrStatus.value === 403) {
    getReqErrTitle.value = 'الوصول مرفوض'
    getReqErrDesc.value = 'لا تملك صلاحية عرض هذا الطلب.'
    return
  }

  if (getReqErrStatus.value === 404) {
    getReqErrTitle.value = 'الطلب غير موجود'
    getReqErrDesc.value = 'لم يتم العثور على طلب الدعم المطلوب.'
    return
  }

  if (getReqErrStatus.value === 429) {
    getReqErrTitle.value = 'محاولات كثيرة'
    getReqErrDesc.value = 'يرجى الانتظار قليلاً قبل إعادة المحاولة.'
    return
  }

  if (getReqErrStatus.value >= 500) {
    getReqErrTitle.value = 'تعذر تحميل الطلب'
    getReqErrDesc.value = 'حدث خطأ أثناء تحميل تفاصيل الطلب.'
    return
  }
  getReqErrTitle.value = 'تعذر الاتصال بالخادم'
  getReqErrDesc.value = 'تحقق من اتصالك بالإنترنت وحاول مرة أخرى.'
}

const getRequestById = async () => {
  if (!requestId) return

  isLoading.value = true
  getReqErrTitle.value = ''
  getReqErrDesc.value = ''
  getReqErrStatus.value = 0

  try {
    const response = await getRequest(requestId)
    request.value = response.request
  } catch (error) {
    handleGetRequestError(error)
    return
  } finally {
    isLoading.value = false
  }

  await getCommentsFunc()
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

const allowsStatus = computed(() => {
  let allows = []
  if (request?.value?.status === 'open') {
    allows.push({ key: 'in_progress', val: 'قيد المعالجة' })
  } else if (request?.value?.status === 'in_progress') {
    allows.push({ key: 'resolved', val: 'تم الحل' })
  } else if (request?.value?.status === 'resolved') {
    allows.push({ key: 'closed', val: 'مغلق' })
    allows.push({ key: 'in_progress', val: 'قيد المعالجة' })
  } else {
    allows = []
  }
  return allows
})

// define var to store selected status
const selectedStatus = ref('default')

// Function to handle with update status error
const handleUpdateStatusError = async (error) => {
  const status = error?.response?.status
  if (status === 400) {
    toast.error('الحالة المحددة غير صالحة.')
    return
  }
  if (status === 403) {
    toast.error('لا تملك صلاحية تغيير حالة الطلب.')
    return
  }
  if (status === 404) {
    toast.error('طلب الدعم غير موجود.')
    return
  }
  if (status === 409) {
    toast.error('لا يمكن الانتقال إلى الحالة المحددة.')
    selectedStatus.value = 'default'
    await getRequestById()
    return
  }
  if (status === 429) {
    toast.error('يرجى الانتظار قليلاً قبل المحاولة مجدداً.')
    return
  }
  if (status >= 500) {
    toast.error('تعذر تحديث حالة الطلب. حاول مرة أخرى.')
    return
  }
  toast.error('تحقق من اتصالك بالإنترنت وحاول مرة أخرى.')
}

// Define loading state
const isUpdating = ref(false)

// Function to update status
const updateStatusFunc = async () => {
  if (isUpdating.value) return

  isUpdating.value = true
  try {
    const response = await updateStatus(requestId, selectedStatus.value)
    request.value.status = response.request.status
    request.value.updatedAt = response.request.updatedAt
    toast.success('تم تغيير الحالة.')
    selectedStatus.value = 'default'
  } catch (error) {
    await handleUpdateStatusError(error)
  } finally {
    isUpdating.value = false
  }
}

// Define var to store comments
const comments = ref([])

// Define Loading state
const isLoadingComments = ref(true)

// Define title and describe comment error
const commentTitleError = ref('')
const commentDescError = ref('')
const commentStatusError = ref(0)

// Function to handle with get comments error
const handleGetCommentError = (error) => {
  commentStatusError.value = error?.response?.status

  if (commentStatusError.value === 400) {
    commentTitleError.value = 'طلب غير صالح'
    commentDescError.value = 'معرّف طلب الدعم غير صالح.'
    return
  }

  if (commentStatusError.value === 403) {
    commentTitleError.value = 'الوصول مرفوض'
    commentDescError.value = 'لا تملك صلاحية عرض تعليقات هذا الطلب.'
    return
  }

  if (commentStatusError.value === 404) {
    commentTitleError.value = 'الطلب غير موجود'
    commentDescError.value = 'لم يتم العثور على طلب الدعم المطلوب.'
    return
  }

  if (commentStatusError.value === 429) {
    commentTitleError.value = 'محاولات كثيرة'
    commentDescError.value = 'يرجى الانتظار قليلاً قبل إعادة المحاولة.'
    return
  }

  if (commentStatusError.value >= 500) {
    commentTitleError.value = 'تعذر تحميل التعليقات'
    commentDescError.value = 'حدث خطأ أثناء تحميل تعليقات الطلب.'
    return
  }

  commentTitleError.value = 'تعذر الاتصال بالخادم'
  commentDescError.value = 'تحقق من اتصالك بالإنترنت وحاول مرة أخرى.'
}

// Function to get comments
const getCommentsFunc = async () => {
  isLoadingComments.value = true
  commentTitleError.value = ''
  commentDescError.value = ''
  commentStatusError.value = 0

  try {
    const response = await getComments(requestId)
    comments.value = response.comments
  } catch (error) {
    handleGetCommentError(error)
  } finally {
    isLoadingComments.value = false
  }
}

// Define comment content
const commentContent = ref('')

// Define loading state
const isCreating = ref(false)

// Function to handle errors
const handleCreateCommentError = async (error) => {
  const status = error?.response?.status

  if (status === 400) {
    return toast.error('بيانات التعليق غير صالحة.')
  }

  if (status === 403) {
    return toast.error('لا تملك صلاحية إضافة تعليق على هذا الطلب.')
  }

  if (status === 404) {
    return toast.error('طلب الدعم غير موجود.')
  }

  if (status === 409) {
    toast.error('هذا الطلب مغلق ولا يمكن إضافة تعليق عليه.')
    return await getRequestById()
  }

  if (status === 429) {
    return toast.error('يرجى الانتظار قليلاً قبل المحاولة مجدداً.')
  }

  if (status >= 500) {
    return toast.error('تعذر إرسال التعليق. حاول مرة أخرى.')
  }

  return toast.error('تحقق من اتصالك بالإنترنت وحاول مرة أخرى.')
}

// Function to create comment
const createCommentFunc = async () => {
  if (isCreating.value) return

  const content = commentContent.value.trim()

  if (!content) {
    toast.error('يرجى كتابة التعليق.')
    isCreating.value = false
    return
  }

  isCreating.value = true
  try {
    const response = await createComment(requestId, content)
    comments.value.push(response.comment)
    toast.success('تم إرسال التعليق بنجاح.')
    commentContent.value = ''
  } catch (error) {
    await handleCreateCommentError(error)
  } finally {
    isCreating.value = false
  }
}

onMounted(async () => {
  await getRequestById()
})
</script>

<style lang="scss">
.backToRequests {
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

/* Request Skeleton */

.skeleton {
  position: relative;
  overflow: hidden;
  background-color: #e9edf5;
  border-radius: 6px;
  flex-shrink: 0;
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

/* Icons */
.skeleton-icon {
  width: 35px;
  height: 35px;
  min-width: 35px;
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
  border-radius: 5px;
}

/* Text */
.skeleton-text {
  height: 14px;
  border-radius: 5px;
}

.skeleton-line {
  width: 100%;
  height: 13px;
  border-radius: 5px;
}

.skeleton-description {
  width: 100%;
  height: 100px;
  border-radius: 8px;
}

/* Badge */
.skeleton-badge {
  width: 110px;
  height: 35px;
  border-radius: 8px;
}

/* Button */
.skeleton-button {
  width: 100%;
  height: 38px;
  border-radius: 8px;
}

/* Responsive */
@media (max-width: 576px) {
  .skeleton-wrapper {
    padding: 0 8px;
  }

  .skeleton-title-icon {
    width: 45px;
    height: 45px;
  }

  .skeleton-badge {
    width: 75px;
  }

  .requestDetails {
    gap: 6px !important;
  }

  .requestDetails .vr {
    margin: 0 4px !important;
  }

  .dates {
    flex-wrap: wrap;
  }
}

.skeleton {
  position: relative;
  overflow: hidden;
  background-color: #e9edf5;
  border-radius: 6px;
  flex-shrink: 0;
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

@media (max-width: 576px) {
  .comments .header .text .skeleton:last-child {
    max-width: 150px;
  }

  .comments .header .skeleton[style*='110px'] {
    width: 75px !important;
  }

  .comments .commentsContainer {
    max-height: 250px !important;
  }
}
</style>
