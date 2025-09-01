import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../pages/Home.vue')
    },
    {
      path: '/products',
      name: 'products',
      component: () => import('../pages/Products/Index.vue')
    },
    {
      path: '/products/:slug',
      name: 'product-show',
      component: () => import('../pages/Products/Show.vue'),
      props: true
    },
    {
      path: '/collections',
      name: 'collections',
      component: () => import('../pages/Collections/Index.vue')
    },
    {
      path: '/collections/:slug',
      name: 'collection-show',
      component: () => import('../pages/Collections/Show.vue'),
      props: true
    },
    {
      path: '/cart',
      name: 'cart',
      component: () => import('../pages/Cart/Index.vue')
    },
    {
      path: '/checkout',
      name: 'checkout',
      component: () => import('../pages/Checkout/Index.vue')
    },
    {
      path: '/order-complete',
      name: 'order-complete',
      component: () => import('../pages/OrderComplete/Index.vue')
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../pages/About.vue')
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('../pages/Contact.vue')
    },
    {
      path: '/artistic-home',
      name: 'artistic-home',
      component: () => import('../pages/ArtisticHome.vue')
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      redirect: '/'
    }
  ],
})

export default router
