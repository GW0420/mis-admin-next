import request from '@/api'

/**
 * 登录
 */
export const login = data => {
  return request({
    url: '/admin/login',
    method: 'POST',
    data
  })
}

/**
 * 用户管理
 */
export const searchUser = data => {
  return request({
    url: '/admin/user/userSearch',
    method: 'POST',
    data
  })
}
export const editUser = data => {
  return request({
    url: '/admin/user/userEdit',
    method: 'POST',
    data
  })
}
export const deleteUser = data => {
  return request({
    url: '/admin/user/userDelete',
    method: 'POST',
    data
  })
}

/**
 * 角色管理
 */
export const searchRole = data => {
  return request({
    url: '/admin/role/roleSearch',
    method: 'POST',
    data
  })
}
export const roleEdit = data => {
  return request({
    url: '/admin/role/roleEdit',
    method: 'POST',
    data
  })
}
export const roleDelete = data => {
  return request({
    url: '/admin/role/roleDelete',
    method: 'POST',
    data
  })
}

/**
 * 部门管理
 */
export const searchDept = () => {
  return request({
    url: '/admin/dept/deptSearch',
    method: 'GET'
  })
}

export const deptEdit = data => {
  return request({
    url: '/admin/dept/deptEdit',
    method: 'POST',
    data
  })
}

export const deptDelete = data => {
  return request({
    url: '/admin/dept/deptDelete',
    method: 'POST',
    data
  })
}

/**
 * 权限管理
 */
export const searchPermissionTree = () => {
  return request({
    url: '/admin/permission/searchPermissionTree',
    method: 'GET'
  })
}

export const editPermission = data => {
  return request({
    url: '/admin/permission/editPermission',
    method: 'POST',
    data
  })
}

export const deletePermission = data => {
  return request({
    url: '/admin/permission/deletePermission',
    method: 'POST',
    data
  })
}

/**
 * 数据字典
 */
export const editDictionary = data => {
  return request({
    url: '/admin/dictionary/editDictionary',
    method: 'POST',
    data
  })
}

export const searchDictionaryById = data => {
  return request({
    url: '/admin/dictionary/searchDictionaryById',
    method: 'POST',
    data
  })
}

export const deleteDictionary = data => {
  return request({
    url: '/admin/dictionary/deleteDictionary',
    method: 'POST',
    data
  })
}

/**
 * 体检套餐
 */
export const searchGoodsByPage = data => {
  return request({
    url: '/admin/goods/searchGoodsByPage',
    method: 'POST',
    data
  })
}
export const searchGoodsById = data => {
  return request({
    url: '/admin/goods/searchGoodsById',
    method: 'GET',
    params: data
  })
}
export const editGoods = data => {
  return request({
    url: '/admin/goods/editGoods',
    method: 'POST',
    data
  })
}
export const deleteGoods = data => {
  return request({
    url: '/admin/goods/deleteGoods',
    method: 'POST',
    data
  })
}
export const updateGoodsShelf = data => {
  return request({
    url: '/admin/goods/updateGoodsShelf',
    method: 'POST',
    data
  })
}
export const updateGoodsCheckup = data => {
  return request({
    url: '/admin/goods/updateGoodsCheckup',
    method: 'POST',
    data,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}
