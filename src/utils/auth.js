/**
 * 清除本地 JWT 令牌并跳转到登录页
 * @param {object} vm Vue 组件实例
 */
export function logoutAndRedirect(vm) {
  localStorage.removeItem("jwt_token");
  vm.$router.push("/login");
  vm.$message({
    type: "success",
    message: "已退出登录",
  });
}
