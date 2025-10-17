export const organizeList = [
  {
    path: '/organize/user',
    name: '用户管理',
    component: () => import('@/views/organize/user/index.vue'),
    meta: {
      title: '用户管理',
      icon: 'icon-profile'
    }
  },
  {
    path: '/organize/role',
    name: '角色管理',
    component: () => import('@/views/organize/role/index.vue'),
    meta: {
      title: '角色管理',
      icon: 'icon-profile'
    }
  },
  {
    path: '/organize/dept',
    name: '部门管理',
    component: () => import('@/views/organize/dept/index.vue'),
    meta: {
      title: '部门管理',
      icon: 'icon-profile'
    }
  }
]
