export const businessList = [
  {
    path: '/business/goods',
    name: '体检套餐',
    component: () => import('@/views/business/goods/index.vue'),
    meta: {
      title: '体检套餐',
      icon: 'icon-profile'
    }
  },
  {
    path: '/business/rule',
    name: '促销规则',
    component: () => import('@/views/business/rule/index.vue'),
    meta: {
      title: '促销规则',
      icon: 'icon-profile'
    }
  },
  {
    path: '/business/customer',
    name: '客户档案',
    component: () => import('@/views/business/customer/index.vue'),
    meta: {
      title: '客户档案',
      icon: 'icon-profile'
    }
  },
  {
    path: '/business/order',
    name: '订单管理',
    component: () => import('@/views/business/order/index.vue'),
    meta: {
      title: '订单管理',
      icon: 'icon-profile'
    }
  },
  {
    path: '/business/im',
    name: '客服IM',
    component: () => import('@/views/business/im/index.vue'),
    meta: {
      title: '客服IM',
      icon: 'icon-profile'
    }
  }
]
