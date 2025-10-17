<template>
  <div class="error">
    <div class="picture">
      <img src="@/assets/images/404.png" alt="" />
    </div>
    <div class="describle">
      <div class="title">404</div>
      <div>很抱歉，你访问的页面不存在！</div>
      <div>
        <router-link to="/organize/user">
          <a-button type="primary" class="button">返回首页</a-button>
        </router-link>
      </div>
      <div>请检查您输入的URL是否正确，或单击按钮返回首页。</div>
    </div>
  </div>
</template>

<script setup></script>

<style lang="scss">
.error {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
  height: 100vh;
  width: 100%;
  .picture {
    img {
      width: 600px;
      height: 600px;
    }
  }
  .describle {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 16px;
    height: 300px;
    .title {
      font-size: 64px;
    }
    .button {
      background: #127fff;
    }
  }
}
</style>
