import axios from 'axios'
import { message } from 'ant-design-vue'
import store from '@/store'
import { removeAllItem } from '@/util/storage'
import router from '@/router'

const service = axios.create({
  baseURL: process.env.VUE_APP_BASE_API,
  timeout: 5000
})

// 请求拦截器
service.interceptors.request.use(config => {
  // 如果存在token,注入token
  // console.log("token==>", store.getters.token)
  let token = store.getters.token
  if (token) {
    config.headers.token = token
  }
  // config.headers.Authorization = `Bearer ${store.getters.token}`
  return config // 必须返回配置
})

// 响应拦截器
service.interceptors.response.use(
  response => {
    // console.log("response==>", response.data)
    const { code, data, msg } = response.data

    // 要根据success的成功决定下面的操作
    if (code == 200) {
      return data
    } else if (code == 203) {
      store.dispatch('login/useLogin', '')
      removeAllItem()
      message.error(data.slice(0, data.indexOf('：')))
      router.push({ path: '/login' })
    } else {
      // 业务错误
      message.error(msg)
      return Promise.reject(new Error(msg))
    }
  },
  error => {
    // 提示错误信息
    return Promise.reject(error)
  }
)

export default service
