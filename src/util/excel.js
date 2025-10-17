// 导出封装

import axios from 'axios'
import { getItem } from './storage'

/**
 *
 * @param url 导出地址
 * @param params 想要携带的参数
 */
export function exportExcel(url, params) {
  axios.interceptors.request.use(
    config => {
      // config.headers.authorization = 'Bearer ' + GET_COOKIE('token')
      config.headers.token = getItem('token')
      config.headers.Accept = 'application/x-www-form-urlencoded'
      return config
    },
    error => {
      return Promise.reject(error)
    }
  )
  axios.get(url, { params, responseType: 'arraybuffer' }).then(resp => {
    const { data, headers } = resp
    const fileName = params.id + '.xlsx'
    const blob = new Blob([data], { type: headers['content-type'] })
    const dom = document.createElement('a')
    const url = window.URL.createObjectURL(blob)
    dom.href = url
    dom.download = decodeURI(fileName)
    dom.style.display = 'none'
    document.body.appendChild(dom)
    dom.click()
    dom.parentNode.removeChild(dom)
    window.URL.revokeObjectURL(url)
  })
}
