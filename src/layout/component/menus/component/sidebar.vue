<template>
  <a-menu
    v-model:openKeys="openKeys"
    v-model:selectedKeys="selectedKeys"
    mode="inline"
    :theme="$store.getters.isDark ? 'light' : 'dark'"
    :items="menuList"
    :inline-collapsed="!$store.getters.isCollapse"
    :class="[$store.getters.isCollapse ? 'sidebarOpen' : 'sidebarClose']"
    @click="onMenuClick"
  />
</template>

<script setup>
import { watch, ref, h } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import store from '@/store'

const route = useRoute()
const router = useRouter()
const menuList = [
  {
    key: '/home',
    label: '首页',
    icon: () => h('div', { class: 'iconfont icon-profile', style: { fontSize: '16px' } })
  },
  {
    key: '/organize',
    label: '组织管理',
    icon: () => h('div', { class: 'iconfont icon-profile', style: { fontSize: '16px' } }),
    children: [
      {
        key: '/organize/user',
        parent: '/organize',
        label: '用户管理',
        icon: () => h('div', { class: 'iconfont icon-profile', style: { fontSize: '16px' } })
      },
      {
        key: '/organize/role',
        parent: '/organize',
        label: '角色管理',
        icon: () => h('div', { class: 'iconfont icon-profile', style: { fontSize: '16px' } })
      },
      {
        key: '/organize/dept',
        parent: '/organize',
        label: '部门管理',
        icon: () => h('div', { class: 'iconfont icon-profile', style: { fontSize: '16px' } })
      }
    ]
  },
  {
    key: '/business',
    label: '业务管理',
    icon: () => h('div', { class: 'iconfont icon-profile', style: { fontSize: '16px' } }),
    children: [
      {
        key: '/business/goods',
        parent: '/business',
        label: '体检套餐',
        icon: () => h('div', { class: 'iconfont icon-profile', style: { fontSize: '16px' } })
      },
      {
        key: '/business/rule',
        parent: '/business',
        label: '促销规则',
        icon: () => h('div', { class: 'iconfont icon-profile', style: { fontSize: '16px' } })
      },
      {
        key: '/business/customer',
        parent: '/business',
        label: '客户档案',
        icon: () => h('div', { class: 'iconfont icon-profile', style: { fontSize: '16px' } })
      },
      {
        key: '/business/order',
        parent: '/business',
        label: '订单管理',
        icon: () => h('div', { class: 'iconfont icon-profile', style: { fontSize: '16px' } })
      },
      {
        key: '/business/im',
        parent: '/business',
        label: '客服IM',
        icon: () => h('div', { class: 'iconfont icon-profile', style: { fontSize: '16px' } })
      }
    ]
  },
  {
    key: '/check',
    label: '体检管理',
    icon: () => h('div', { class: 'iconfont icon-profile', style: { fontSize: '16px' } }),
    children: [
      {
        key: '/check/appointment',
        parent: '/check',
        label: '体检预约',
        icon: () => h('div', { class: 'iconfont icon-profile', style: { fontSize: '16px' } })
      },
      {
        key: '/check/checkin',
        parent: '/check',
        label: '体检签到',
        icon: () => h('div', { class: 'iconfont icon-profile', style: { fontSize: '16px' } })
      },
      {
        key: '/check/restriction',
        parent: '/check',
        label: '预约设置',
        icon: () => h('div', { class: 'iconfont icon-profile', style: { fontSize: '16px' } })
      },
      {
        key: '/check/checkup',
        parent: '/check',
        label: '医生检查',
        icon: () => h('div', { class: 'iconfont icon-profile', style: { fontSize: '16px' } })
      },
      {
        key: '/check/report',
        parent: '/check',
        label: '体检报告',
        icon: () => h('div', { class: 'iconfont icon-profile', style: { fontSize: '16px' } })
      }
    ]
  },
  {
    key: '/system',
    label: '系统管理',
    icon: () => h('div', { class: 'iconfont icon-profile', style: { fontSize: '16px' } }),
    children: [
      {
        key: '/system/fregulation',
        parent: '/system',
        label: '人员限流',
        icon: () => h('div', { class: 'iconfont icon-profile', style: { fontSize: '16px' } })
      },
      {
        key: '/system/menu',
        parent: '/system',
        label: '菜单管理',
        icon: () => h('div', { class: 'iconfont icon-profile', style: { fontSize: '16px' } })
      },
      {
        key: '/system/dictionary',
        parent: '/system',
        label: '数据字典',
        icon: () => h('div', { class: 'iconfont icon-profile', style: { fontSize: '16px' } })
      }
    ]
  }
]
const selectedKeys = ref(['/home'])
const openKeys = ref(['/organize', '/'])
const onMenuClick = data => {
  router.push(data.key)
}
watch(
  route,
  msg => {
    let menuChecks = msg.path.split('/').filter(item => Boolean(item))
    selectedKeys.value = [msg.path]
    openKeys.value = [`/${menuChecks[0]}`]
  },
  { deep: true, immediate: true }
)

// 权限标识
const permissions = store.getters.permissions
// 树形结构平铺
function flattenTree(tree) {
  let flatArray = []
  function recurse(currentLevel) {
    currentLevel.forEach(node => {
      // 添加当前节点到flatArray
      const permissionKey = node.key.split('/').join(':').slice(1).toUpperCase()
      if (permissions.includes(permissionKey)) {
        flatArray.push({ key: node.key, parent: node.parent || null, label: node.label, icon: node.icon })
      }

      // 检查是否有children属性，若有则递归调用
      if (node.children) {
        recurse(node.children)
      }
    })
  }

  recurse(tree)
  return flatArray
}
// json数组转树形结构
function arrayToTree(items) {
  const rootItems = [] // 存储根节点
  const lookup = {} // 用于快速查找

  items.forEach(item => {
    lookup[item.key] = item // 初始化lookup对象
    item.children = [] // 初始化children属性
  })

  items.forEach(item => {
    if (item.parent === null) {
      // 如果parent为null，则是根节点
      rootItems.push(item)
    } else {
      // 找到父节点，并添加当前节点为其子节点
      const parentItem = lookup[item.parent]
      if (parentItem) {
        parentItem.children.push(item)
      }
    }
  })

  // 清理最后一层的空children数组
  function cleanLastLayerChildren(node) {
    if (node.children.length === 0) {
      delete node.children // 删除最后一层的children字段
    } else {
      node.children.forEach(child => cleanLastLayerChildren(child))
    }
  }

  rootItems.forEach(root => cleanLastLayerChildren(root))

  return rootItems
}
// 返回权限菜单
// const treeData = arrayToTree(flattenTree(menuList))
</script>

<style lang="scss" scoped>
.sidebarOpen {
  width: 210px;
}

.sidebarClose {
  width: 60px;
}

.ant-menu {
  height: calc(100% - 90px) !important;
  width: 100%;
  overflow: hidden;
  overflow-y: scroll;
  border-right: initial;
}

:deep(.ant-menu-item .ant-menu-title-content) {
  margin-left: 6px !important;
}

:deep(.ant-menu-submenu-title .ant-menu-title-content) {
  margin-left: 6px !important;
}
</style>
