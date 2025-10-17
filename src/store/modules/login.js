import { getItem, setItem } from '@/util/storage'
export default {
  namespaced: true,
  state: () => ({
    token: getItem('token') || '',
    permissions: getItem('permissions') || '',
    treeList: getItem('treeList') || '',
    roleList: getItem('roleList') || '',
    deptList: getItem('deptList') || ''
  }),
  mutations: {
    setToken(state, data) {
      setItem('token', data)
      state.token = data
    },
    setPermissions(state, data) {
      setItem('permissions', data)
      state.permissions = data
    },
    setTree(state, data) {
      setItem('treeList', data)
      state.treeList = data
    },
    setRole(state, data) {
      setItem('roleList', data)
      state.roleList = data
    },
    setDept(state, data) {
      setItem('deptList', data)
      state.deptList = data
    }
  },
  actions: {
    useLogin(context, data) {
      context.commit('setToken', data)
    },
    usePermissions(context, data) {
      context.commit('setPermissions', data)
    },
    useTree(context, data) {
      context.commit('setTree', data)
    },
    useRole(context, data) {
      context.commit('setRole', data)
    },
    useDept(context, data) {
      context.commit('setDept', data)
    }
  }
}
