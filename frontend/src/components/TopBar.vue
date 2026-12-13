<template>
  <div class="TopBar bg-white p-2 px-4 d-flex align-items-center justify-content-between shadow-sm">
    <button
      class="btn d-lg-none fs-4"
      style="border-color: transparent"
      type="button"
      data-bs-toggle="offcanvas"
      data-bs-target="#offcanvasWithBothOptions"
      aria-controls="offcanvasWithBothOptions"
    >
      <i class="bi bi-list"></i>
    </button>

    <div class="d-none d-lg-block">
      <nav aria-label="breadcrumb ">
        <ol class="breadcrumb m-0">
          <li class="breadcrumb-item fw-bold">
            <router-link
              :to="{ name: 'HomePage' }"
              class="text-decoration-none"
              style="color: #74829c"
              >الرئيسية</router-link
            >
          </li>
          <li class="breadcrumb-item active fw-bold" aria-current="page">
            <router-link
              v-if="route.name === 'RequestDetails'"
              :to="{ name: 'MyRequestsPage' }"
              :class="route.name === 'RequestDetails' ? 'text-decoration-none ' : ''"
              :style="{ color: route.name === 'RequestDetails' ? '#74829c' : '' }"
            >
              {{ route.name === 'CreateRequest' ? ' إنشاء طلب دعم' : 'طلباتي' }}
            </router-link>
            <div v-if="route.name !== 'RequestDetails'" class="d-inline">
              {{ route.name === 'CreateRequest' ? ' إنشاء طلب دعم' : 'طلباتي' }}
            </div>
          </li>
          <li
            class="breadcrumb-item active fw-bold"
            aria-current="page"
            style="color: #174cc0"
            v-if="route.name === 'RequestDetails'"
          >
            تفاصيل الطلب
          </li>
        </ol>
      </nav>
    </div>

    <div class="logo d-none d-sm-block d-lg-none">
      <img :src="logo" class="img-fluid" style="width: 145px" alt="Logo" />
    </div>

    <div class="profile d-flex align-items-center gap-2" v-if="user">
      <div class="details">
        <div class="name fw-bold" style="color: #192a4e">{{ user.name }}</div>
        <div class="role" style="color: #909cb0">
          {{ user.role === 'employee' ? 'موظف' : 'مسؤول' }}
        </div>
      </div>
      <div
        class="icon rounded-pill d-flex align-items-center justify-content-center fw-bold"
        style="width: 35px; height: 35px; background-color: #dce8ff; color: #0d4dc1"
        v-if="!user.avatar"
      >
        {{ user.name.substr(0, 1) }}
      </div>
      <div class="img" v-else>
        <img
          :src="`${API_URL}/${user.avatar}`"
          style="width: 40px; height: 40px; object-fit: cover"
          alt="avatar"
          class="rounded-pill"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '@/stores/authStore'
import { onMounted, ref } from 'vue'
import logo from '@/assets/SupportHubLogo.png'
import { useRoute } from 'vue-router'

const route = useRoute()

const user = ref(null)

const authStore = useAuthStore()

const API_URL = import.meta.env.VITE_API_URL

onMounted(() => {
  user.value = authStore.user
})
</script>
