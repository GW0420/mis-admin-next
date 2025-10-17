// 递归菜单
export const deepData = (data, level = 1) => {
  let arr = []
  arr = data.map((items, index) => {
    items.level = level
    if (items.children) {
      items.children = deepData(items.children, level + 1)
    }
    items.children = items.children.length > 0 ? items.children : null
    return { ...items }
  })
  return arr
}

// 获取所有菜单的子级
export const getAllChildIds = node => {
  let ids = []
  if (node.children && Array.isArray(node.children)) {
    for (let child of node.children) {
      ids.push(child.id)
      // 递归获取子节点的子节点ID
      ids = ids.concat(getAllChildIds(child))
    }
  }
  return ids
}

// 深拷贝函数
export const deepClone = obj => {
  // 如果是null或者不是复杂类型，则直接返回
  if (obj === null || typeof obj !== 'object') {
    return obj
  }

  // 根据对象的类型创建一个空的副本
  let copy = Array.isArray(obj) ? [] : {}

  // 递归地复制对象属性
  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      copy[key] = deepClone(obj[key])
    }
  }

  return copy
}
