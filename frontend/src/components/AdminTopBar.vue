<template>
  <div
    class="AdminTopBar shadow-sm border-bottom"
    style="
      background: linear-gradient(90deg, #0b3e92 0%, #072a66 100%);
      position: sticky;
      top: 0;
      z-index: 100;
    "
  >
    <div
      class="container d-flex flex-column flex-sm-row align-items-center justify-content-between py-3"
    >
      <div class="logo mb-2 mb-sm-0">
        <img :src="logo" alt="Logo" class="img-fluid" style="width: 150px" />
      </div>
      <div class="d-flex align-items-center">
        <div class="admin d-flex align-items-center gap-3">
          <div
            class="icon d-flex justify-content-center align-items-center pb-2 fs-4 rounded-pill fw-bold"
            style="width: 40px; height: 40px; background-color: #dce8ff; color: #0d4dc1"
          >
            م
          </div>
          <div class="name text-light">
            <div class="fw-bold">مسؤول النظام</div>
            <div class="role small" style="color: #cde0ff">مسؤول</div>
          </div>
        </div>
        <div class="vr mx-3 text-light fw-bold"></div>
        <div class="logout mainBtn">
          <button
            class="btn btn-outline-primary text-light d-flex align-items-center justify-content-center gap-2"
            type="button"
            @click="handleLogout"
          >
            <div class="icon"><i class="bi bi-box-arrow-in-right fs-5"></i></div>
            <div class="text">تسجيل الخروج</div>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import logo from '@/assets/SupportHubLightLogo.png'
import { useAuthStore } from '@/stores/authStore'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const handleLogout = async () => {
  await authStore.logout()
  await router.replace({ name: 'Login' })
}
</script>
