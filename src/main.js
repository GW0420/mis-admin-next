import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'

// css样式
import './style/reset.scss'
import 'animate.css'

// 全局注册组件
import register from './util/register'

// svg-icon组件
import InstallIcon from '@/assets/icons/index'

// permission
// import './router/permission'

// // Antd
// import Antd from 'ant-design-vue'
// import 'ant-design-vue/dist/reset.css'

// 注册
const app = createApp(App)

app.use(register)
app.use(store)
app.use(router)
app.use(InstallIcon)
app.mount('#app')
