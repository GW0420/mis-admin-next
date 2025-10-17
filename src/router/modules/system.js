export const systemList = [
  {
    path: '/system/fregulation',
    name: '人员限流',
    component: () => import('@/views/system/fregulation/index.vue'),
    meta: {
      title: '人员限流',
      icon: 'icon-profile'
    }
  },
  {
    path: '/system/menu',
    name: '菜单管理',
    component: () => import('@/views/system/menu/index.vue'),
    meta: {
      title: '菜单管理',
      icon: 'icon-profile'
    }
  },
  {
    path: '/system/dictionary',
    name: '数据字典',
    component: () => import('@/views/system/dictionary/index.vue'),
    meta: {
      title: '数据字典',
      icon: 'icon-profile'
    }
  }
]
