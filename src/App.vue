<template>
  <a-config-provider
    :theme="{
      token: {
        colorPrimary: '#3963bc'
      }
    }"
    :locale="zhCN"
  >
    <router-view />
  </a-config-provider>
</template>

<script setup>
import zhCN from 'ant-design-vue/es/locale/zh_CN'
</script>

<style lang="scss"></style>
