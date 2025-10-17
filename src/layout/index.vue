<template>
  <a-watermark
    :height="30"
    :width="130"
    :gap="[150, 150]"
    image="https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*lkAoRbywo0oAAAAAAAAAAAAADrJ8AQ/original"
  >
    <div class="layout">
      <div :class="['aside', $store.getters.isCollapse ? 'sidebarOpen' : 'sidebarClose']">
        <menus></menus>
      </div>
      <div :class="['container', $store.getters.isCollapse ? 'sidebarOpen' : 'sidebarClose']">
        <div class="header">
          <navbar></navbar>
        </div>
        <tabs></tabs>
        <div class="main">
          <router-view v-slot="{ Component, route }">
            <transition-group name="fade-transform" mode="out-in">
              <div :class="['content']" :key="route.path" v-if="isRouterAlive">
                <component :is="Component" />
              </div>
            </transition-group>
          </router-view>
        </div>
      </div>
    </div>
  </a-watermark>
</template>

<script setup>
import menus from './component/menus/index.vue'
import navbar from './component/navbar.vue'
import tabs from './component/tabs'
import { ref, provide } from 'vue'

const isRouterAlive = ref(true)
provide('isRouterAlive', isRouterAlive)
</script>

<style lang="scss" scoped>
.layout {
  width: 100vw;
  height: 100vh;
  border-radius: 7px;
  background: #001529;
  overflow: hidden;
  display: flex;
  .aside {
    height: 100%;
    transition: all 0.4s;
    z-index: 1;
    overflow: hidden;
    user-select: none;
    &.sidebarOpen {
      width: 210px;
    }
    &.sidebarClose {
      width: 60px;
    }
    &.borderDark {
      border-right: initial;
      background: #fff;
    }
    &.borderLight {
      border-right: 1px solid #001529;
      background: #001529;
    }
  }
  .container {
    flex-grow: 1;
    height: 100%;
    width: 100%;
    transition: all 0.3s;
    &.sidebarOpen {
      width: calc(100vw - 210px);
    }
    &.sidebarClose {
      width: calc(100vw - 60px);
    }
    .header {
      background: #eef4f9;
      height: 50px;
      padding: 0 16px;
      display: flex;
      align-items: center;
    }
    .main {
      height: calc(100% - 90px);
      background: #f5f7fa;
      padding: 0;
      box-sizing: border-box;
      position: relative;
      .content {
        height: 100%;
        padding: 16px;
        box-sizing: border-box;
        overflow: hidden;
        overflow-y: scroll;
      }
    }
  }
}
</style>
