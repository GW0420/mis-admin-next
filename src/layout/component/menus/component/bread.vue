<template>
  <div :class="['bread', $store.getters.isCollapse ? 'expand' : 'collapse']" @click="onHumburgerClick">
    <span :class="['iconfont', $store.getters.isCollapse ? 'icon-caidandakai' : 'icon-caidanzhedie']"></span>
  </div>
</template>

<script setup>
import { useStore } from 'vuex'

const store = useStore()

const onHumburgerClick = () => {
  store.dispatch('app/getCollapse')
}
</script>

<style scoped lang="scss">
.bread {
  box-shadow: 0 0 6px -2px #409eff;
  width: 100%;
  height: 40px;
  line-height: 36px;
  color: #fff;
  transition: all 0.3s;
  color: #409eff;
  box-sizing: border-box;
  margin-top: 3px;
  &.expand {
    width: 210px;
    padding-left: 16px;
  }
  &.collapse {
    width: 60px;
    padding-left: 22px;
  }
  .iconfont {
    cursor: pointer;
  }
}
</style>
