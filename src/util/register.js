/**
 * @constructor sun
 * @description 全局注册组件
 */

import sunLoading from '@/components/Loading.vue'
import diaLogModal from '@/components/DiaLogModal.vue'
import Upload from '@/components/Upload.vue'

// ant-design
import Antd from 'ant-design-vue'
import * as antIcons from '@ant-design/icons-vue'
import 'ant-design-vue/dist/reset.css'

// 注册
export default app => {
  app.component('sunLoading', sunLoading)
  app.component('diaLogModal', diaLogModal)
  app.component('Upload', Upload)

  // 注册ant-design图标
  Object.keys(antIcons).forEach(key => {
    app.component(key, antIcons[key])
  })
  app.use(Antd)
}
