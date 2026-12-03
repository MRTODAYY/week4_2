import Vue from 'vue'
import VueRouter from 'vue-router'
import UserView from '../views/element/UserView.vue'
import QuestionView from '../views/element/QuestionView.vue'
import LoginView from '../views/element/LoginView.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/user',
    name: 'user',
    component: UserView,
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/question',
    name: 'question',
    component: QuestionView,
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView
  }
]

const router = new VueRouter({
  base: process.env.BASE_URL,
  routes
})

// 全局导航守卫：未登录访问受保护页面时重定向到 /login
router.beforeEach((to, from, next) => {
  if (to.matched.some(record => record.meta.requiresAuth)) {
    const token = localStorage.getItem('jwt_token');
    if (!token) {
      next('/login');
    } else {
      next();
    }
  } else {
    next();
  }
});

export default router
