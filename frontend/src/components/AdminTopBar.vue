<template>
  <div class="AdminTopBar bg-white shadow-sm border-bottom">
    <div class="container d-flex align-items-center justify-content-between py-3">
      <div class="logo">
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
          <div class="name">
            <div class="fw-bold">مسؤول النظام</div>
            <div class="role small" style="color: #78859d">مسؤول</div>
          </div>
        </div>
        <div class="vr mx-3"></div>
        <div class="logout">
          <button
            class="btn btn-outline-primary d-flex align-items-center justify-content-center gap-2"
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
import logo from '@/assets/SupportHubLogo.png'
</script>
