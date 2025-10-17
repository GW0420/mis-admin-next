<template>
  <div class="navbar">
    <div class="navbar-left">
      <div class="breadcrumb">
        <a-breadcrumb>
          <a-breadcrumb-item v-for="(item, index) in breadcrumbList" :key="index">
            <span class="breadcrumb-title">{{ item }}</span>
          </a-breadcrumb-item>
        </a-breadcrumb>
      </div>
    </div>
    <div class="navbar-right">
      <div class="image">
        <img src="@/assets//images/avatar.jpg" alt="" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { watch, ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const breadcrumbList = ref('')
watch(
  route,
  msg => {
    breadcrumbList.value = [route.meta.title]
  },
  { deep: true, immediate: true }
)
</script>

<style lang="scss" scoped>
.navbar {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  .navbar-left {
    display: flex;
    align-items: center;
    column-gap: 16px;
    .breadcrumb-title {
      font-size: 16px;
      font-weight: 500;
    }
  }
  .navbar-right {
    display: flex;
    justify-content: center;
    column-gap: 16px;
    .image {
      width: 40px;
      height: 40px;
      border-radius: 8px;
      overflow: hidden;
      background: #4793ef;
      img {
        width: 100%;
        height: 100%;
      }
    }
  }
}
</style>
