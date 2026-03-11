import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import Login from '@/views/Login.vue'
import register from '@/views/Register.vue'
import { useAuthStore } from '@/stores/authStore'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [

    //rutas para  Login y Register
    {
      path: '/login',
      name: 'login',
      component:Login
    },
    {
     path: '/register',
      name: 'register',
      component:register 
    },

    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    // ruta para componente order - interfaz publica
    {
      path: '/order',
      name: 'Order',
      component: () => import('@/views/OrderView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
    {
   path: '/mis-ordenes',
   name: 'mis-ordenes',
   component: () => import('@/views/misOrdenes.vue'),
   meta: { requiresAuth: true }
},

   // ADMIN PANEL
    {
      path:'/admin',
      component: () => import('@/components/layouts/AdminLayout.vue'),
      meta:{ requiresAuth:true, role:['ADMIN','VENDEDOR','CLIENTE'] },

      children:[

        {
          path:'dashboard',
          name:'admin-dashboard',
          component: () => import('@/views/admin/Dashboard.vue')
        },

        {
          path:'catalogos',
          name:'admin-catalogos',
          component: () => import('@/views/admin/Catalogos.vue')
        },

        {
          path:'productos',
          name:'admin-productos',
          component: () => import('@/views/admin/Productos.vue')
        },

        {
          path:'ordenes',
          name:'admin-ordenes',
          component: () => import('@/views/admin/Ordenes.vue')
        },

        {
          path:'usuarios',
          name:'admin-usuarios',
          component: () => import('@/views/admin/Usuarios.vue')
        },

        {
          path:'reportes',
          name:'admin-reportes',
          component: () => import('@/views/admin/Reportes.vue')
        },
        
        {
          path:'marcas',
          name:'admin-marcas',
          component: () => import('@/views/admin/Marcas.vue')
        },
        

      ]
    }
    

    
  ],
})
router.beforeEach((to) => {
  const authStore = useAuthStore()

  // Requiere login
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return '/login'
  }

  // Validación de roles
  if (to.meta.role) {
    const userRoles = authStore.user?.roles?.map(r => r.name) || []

    if (Array.isArray(to.meta.role)) {
      const hasRole = to.meta.role.some(role => userRoles.includes(role))
      if (!hasRole) return '/'
    } else {
      if (!userRoles.includes(to.meta.role)) return '/'
    }
  }

  // Rutas solo invitados
  if (to.meta.guest && authStore.isAuthenticated) {
    return '/'
  }
})

export default router
