import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: () => import('@/views/Home.vue')
    },
    {
      path: '/articles',
      name: 'Articles',
      component: () => import('@/views/Articles.vue')
    },
    {
      path: '/articles/:id',
      name: 'ArticleDetail',
      component: () => import('@/views/ArticleDetail.vue')
    },
    {
      path: '/projects',
      name: 'Projects',
      component: () => import('@/views/Projects.vue')
    },
    {
      path: '/projects/:id',
      name: 'ProjectDetail',
      component: () => import('@/views/ProjectDetail.vue')
    },
    {
      path: '/docs',
      name: 'Docs',
      component: () => import('@/views/Docs.vue')
    },
    {
      path: '/docs/:id/:page?',
      name: 'DocDetail',
      component: () => import('@/views/DocDetail.vue')
    },
    {
      path: '/about',
      name: 'About',
      component: () => import('@/views/About.vue')
    },
    { path: '/downloads', redirect: '/projects' },
    { path: '/app/:id', redirect: (to) => `/projects/${to.params.id}` },
    { path: '/contact', redirect: '/about' },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return
    return { top: 0 }
  }
})

router.afterEach((to) => {
  const titles: Record<string, string> = {
    Home: 'Murchey · 文章与项目',
    Articles: '文章 · Murchey',
    Projects: '项目 · Murchey',
    Docs: '文档 · Murchey',
    About: '关于 · Murchey',
    ArticleDetail: '文章 · Murchey',
    ProjectDetail: '项目 · Murchey',
    DocDetail: '文档 · Murchey',
  }
  const name = typeof to.name === 'string' ? to.name : ''
  document.title = titles[name] ?? 'Murchey · 文章与项目'
})

export default router
