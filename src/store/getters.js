export const getters = {
  token: state => state.login.token,
  permissions: state => state.login.permissions,
  treeList: state => state.login.treeList,
  roleList: state => state.login.roleList,
  deptList: state => state.login.deptList,
  isCollapse: state => state.app.isCollapse,
  tabsList: state => state.app.tabsList,
  tabsRises: state => state.app.tabsRises
}
