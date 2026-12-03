const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  lintOnSave: false,
  devServer: {
    port: 8081,
    // 使用后端 CorsConfig 跨域访问后，关闭前端代理
    // proxy: {
    //   '/': {
    //     target: 'http://localhost:8080',
    //     changeOrigin: true,
    //     ws: false,
    //     pathRewrite: {
    //       '^/': ''
    //     }
    //   }
    // }
  }
})
