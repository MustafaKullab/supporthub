<template>
  <div class="Parent" style="position: sticky; top: 0; z-index: 1000">
    <div
      class="SideBar min-vh-100 text-center px-3 offcanvas-lg offcanvas-start"
      data-bs-scroll="true"
      tabindex="-1"
      id="offcanvasWithBothOptions"
      aria-labelledby="offcanvasWithBothOptionsLabel"
    >
      <div class="logo offcanvas-lg-header">
        <img :src="logo" class="img-fluid" style="width: 200px" alt="Logo" />
      </div>

      <div
        class="d-flex flex-column justify-content-between offcanvas-body p-0"
        style="height: calc(100vh - 68px)"
      >
        <div class="links text-start">
          <div class="desc" style="color: #9ab9fc">القائمة الرئيسية</div>
          <ul class="links list-unstyled my-3">
            <li class="home mb-2">
              <router-link
                :to="{ name: 'HomePage' }"
                class="text-light text-decoration-none d-flex align-items-center gap-2 p-2 px-3 rounded fw-bold"
                :class="{ active: route.name === 'HomePage' }"
              >
                <div class="icon"><i class="bi bi-house"></i></div>
                <div class="text">الرئيسية</div>
              </router-link>
            </li>
            <li class="createReq mb-2">
              <router-link
                :to="{ name: 'CreateRequest' }"
                class="text-light text-decoration-none d-flex align-items-center gap-2 p-2 px-3 rounded fw-bold"
                :class="{ active: route.name === 'CreateRequest' }"
              >
                <div class="icon"><i class="bi bi-file-plus"></i></div>
                <div class="text">إنشاء طلب جديد</div>
              </router-link>
            </li>
            <li class="requests">
              <router-link
                :to="{ name: 'MyRequestsPage' }"
                class="text-light text-decoration-none d-flex align-items-center gap-2 p-2 px-3 rounded fw-bold"
                :class="{ active: route.name === 'MyRequestsPage' }"
              >
                <div class="icon"><i class="bi bi-file-plus"></i></div>
                <div class="text">طلباتي</div>
              </router-link>
            </li>
            <li class="requests">
              <a
                class="text-light text-decoration-none d-flex align-items-center gap-2 p-2 px-3 rounded fw-bold"
                style="cursor: pointer"
                type="button"
                @click="handleLogout"
              >
                <div class="icon"><i class="bi bi-box-arrow-in-right fs-5"></i></div>
                <div class="text">تسجيل الخروج</div>
              </a>
            </li>
          </ul>
        </div>

        <div
          class="aboutHub py-3 px-2 rounded-2 border mb-3"
          style="
            background-color: rgba(255, 255, 255, 0.08);
            backdrop-filter: blur(1px);
            border-color: #4665b2 !important;
            box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
          "
        >
          <div class="title fw-bold fs-5 text-light m-0">SupportHub</div>
          <p class="desc m-0 text-start" style="color: #c9d5f2">
            منصة الدعم الداخلي للموظفين دعم أسرع ، ومتابعة أسهل
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import logo from '@/assets/SupportHubLightLogo.png'
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const handleLogout = async () => {
  await authStore.logout()
  await router.replace({ name: 'Login' })
}

// Define route Obj
const route = useRoute()
</script>

<style lang="scss">
.Parent {
  .SideBar {
    @media (max-width: 991px) {
      width: 200px !important;
    }
    background-image: url('@/assets/SideBarImg.png');
    background-position: center;
    background-size: cover;
    ul {
      a {
        transition: 0.2s;
        &.active,
        &:hover {
          background-color: white !important;
          color: #094bcd !important;
        }
        .text {
          @media (max-width: 1200px) {
            font-size: 11px;
          }
        }
      }
    }
    .aboutHub {
      .desc {
        @media (max-width: 991px) {
          font-size: 14px !important;
        }
      }
    }
  }
}
</style>
