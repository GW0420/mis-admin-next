import { getItem } from '@/util/storage'
import router from './index'
import store from '@/store'
import { message } from 'ant-design-vue'

// 白名单
const whiteList = ['/login', '/404']

// 路由前置守卫
router.beforeEach(async (to, from, next) => {
  const routerList =
    flattenTree(getItem('treeList') || [])
      ?.filter(item => item.path)
      ?.map(v => v.path) || []

  // 存在token,进入主页
  if (store.getters.token) {
    if (to.path === '/login') {
      next('/')
    } else if (![...routerList, '/404'].includes(to.path)) {
      message.error('当前路由不存在')
      next('/404')
    } else {
      next()
    }
  } else {
    // 不存在token,且不在白名单中,退出至登录页
    if (whiteList.indexOf(to.path) > -1) {
      next()
    } else {
      next('/login')
    }
  }
})

// 树形结构平铺
function flattenTree(tree) {
  let flatArray = []
  function recurse(currentLevel) {
    currentLevel.forEach(node => {
      // 添加当前节点到flatArray

      flatArray.push({ name: node.moduleName, path: node.path })

      // 检查是否有children属性，若有则递归调用
      if (node.children) {
        recurse(node.children)
      }
    })
  }

  recurse(tree)
  return flatArray
}
