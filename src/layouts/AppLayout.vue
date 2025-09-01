<template>
    <div class="min-h-screen bg-gray-50">
        <!-- Navigation -->
        <nav class="bg-white shadow-sm border-b border-gray-200">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between h-16">
                    <div class="flex items-center">
                        <router-link to="/" class="flex items-center">
                            <h1 class="text-2xl font-bold text-primary-600">OldHand</h1>
                        </router-link>
                        
                        <div class="hidden sm:ml-10 sm:flex sm:space-x-8">
                            <router-link to="/" class="text-gray-900 hover:text-primary-600 px-3 py-2 text-sm font-medium">
                                Home
                            </router-link>
                            <router-link to="/products" class="text-gray-500 hover:text-primary-600 px-3 py-2 text-sm font-medium">
                                Browse
                            </router-link>
                            <router-link to="/collections" class="text-gray-500 hover:text-primary-600 px-3 py-2 text-sm font-medium">
                                Collections
                            </router-link>
                            <router-link to="/about" class="text-gray-500 hover:text-primary-600 px-3 py-2 text-sm font-medium">
                                About
                            </router-link>
                        </div>
                    </div>
                    
                    <div class="flex items-center space-x-4">
                        <button class="p-2 text-gray-600 hover:text-gray-900">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </button>
                        
                        <router-link to="/cart" class="p-2 text-gray-600 hover:text-gray-900 relative">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            <span v-if="cartCount > 0" class="absolute -top-1 -right-1 bg-primary-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                {{ cartCount }}
                            </span>
                        </router-link>
                        
                        <div v-if="isAuthenticated" class="relative">
                            <button @click="showUserMenu = !showUserMenu" class="flex items-center text-sm font-medium text-gray-700 hover:text-gray-900">
                                <img :src="user.avatar" :alt="user.name" class="w-8 h-8 rounded-full mr-2">
                                {{ user.name }}
                                <svg class="ml-1 h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                                    <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
                                </svg>
                            </button>
                            
                            <!-- User Dropdown Menu -->
                            <div v-if="showUserMenu" class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                                <router-link to="/profile" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                                    Profile
                                </router-link>
                                <router-link to="/orders" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                                    My Orders
                                </router-link>
                                <router-link to="/wishlist" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                                    Wishlist
                                </router-link>
                                <div class="border-t border-gray-100"></div>
                                <button @click="handleLogout" class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                                    Logout
                                </button>
                            </div>
                        </div>
                        <div v-else class="flex items-center space-x-2">
                            <button @click="openAuthModal('login')" class="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                                Login
                            </button>
                            <button @click="openAuthModal('register')" class="bg-sage-600 text-white hover:bg-sage-700 px-4 py-2 rounded-md text-sm font-medium">
                                Register
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
        
        <!-- Flash Messages -->
        <div v-if="flashMessage.success" class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 mx-4 mt-4 rounded">
            {{ flashMessage.success }}
        </div>
        <div v-if="flashMessage.error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 mx-4 mt-4 rounded">
            {{ flashMessage.error }}
        </div>
        
        <!-- Main Content -->
        <main>
            <slot />
        </main>
        
        <!-- Footer -->
        <footer class="bg-gray-900 text-white mt-20">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 class="text-lg font-bold mb-4">OldHand</h3>
                        <p class="text-gray-400 text-sm">Premium designer wallpapers for modern spaces.</p>
                    </div>
                    <div>
                        <h4 class="font-semibold mb-4">Quick Links</h4>
                        <ul class="space-y-2 text-sm text-gray-400">
                            <li><router-link to="/products" class="hover:text-white">All Products</router-link></li>
                            <li><router-link to="/collections" class="hover:text-white">Collections</router-link></li>
                            <li><router-link to="/about" class="hover:text-white">About Us</router-link></li>
                            <li><router-link to="/contact" class="hover:text-white">Contact</router-link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 class="font-semibold mb-4">Customer Service</h4>
                        <ul class="space-y-2 text-sm text-gray-400">
                            <li><a href="#" class="hover:text-white">Shipping Info</a></li>
                            <li><a href="#" class="hover:text-white">Returns</a></li>
                            <li><a href="#" class="hover:text-white">FAQs</a></li>
                            <li><a href="#" class="hover:text-white">Size Guide</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 class="font-semibold mb-4">Newsletter</h4>
                        <p class="text-gray-400 text-sm mb-4">Subscribe for exclusive offers and new designs.</p>
                        <form class="flex">
                            <input type="email" placeholder="Your email" class="bg-gray-800 text-white px-4 py-2 rounded-l-md flex-1">
                            <button type="submit" class="bg-sage-600 px-4 py-2 rounded-r-md hover:bg-sage-700">Subscribe</button>
                        </form>
                    </div>
                </div>
                <div class="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
                    &copy; 2024 OldHand. All rights reserved.
                </div>
            </div>
        </footer>
        
        <!-- Auth Modal -->
        <AuthModal 
            :show="showAuthModal" 
            :mode="authMode"
            @close="closeAuthModal"
        />
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useCart } from '@/composables/useCart.js'
import { useAuth } from '@/composables/useAuth.js'
import AuthModal from '@/components/AuthModal.vue'

const showUserMenu = ref(false)
const showAuthModal = ref(false)
const authMode = ref('login')
const flashMessage = ref({ success: '', error: '' })

const { cartCount } = useCart()
const { user, isAuthenticated, logout, initializeAuth } = useAuth()

const openAuthModal = (mode) => {
    authMode.value = mode
    showAuthModal.value = true
}

const closeAuthModal = () => {
    showAuthModal.value = false
}

const handleLogout = () => {
    logout()
    showUserMenu.value = false
    setFlashMessage('success', 'Logged out successfully!')
}

// Set flash message function
const setFlashMessage = (type, message) => {
    flashMessage.value[type] = message
    setTimeout(() => {
        flashMessage.value[type] = ''
    }, 5000)
}

// Initialize auth on component mount
onMounted(() => {
    initializeAuth()
})

// Export setFlashMessage for use by other components
defineExpose({ setFlashMessage })
</script>