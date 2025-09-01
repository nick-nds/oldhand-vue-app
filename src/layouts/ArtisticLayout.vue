<template>
    <div class="min-h-screen bg-cream">
        <!-- Elegant Navigation -->
        <nav class="fixed w-full top-0 z-50 transition-all duration-300"
             :class="scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between items-center h-16 sm:h-18 md:h-20">
                    <!-- Logo -->
                    <router-link to="/" class="flex items-center group">
                        <div class="relative">
                            <span class="font-serif text-xl sm:text-2xl text-charcoal tracking-wide">Maison</span>
                            <span class="font-light text-xs text-sage-600 absolute -bottom-3 sm:-bottom-4 left-0 tracking-[0.2em] sm:tracking-[0.3em] uppercase">Papiers</span>
                        </div>
                    </router-link>
                    
                    <!-- Center Navigation -->
                    <div class="hidden lg:flex items-center space-x-10">
                        <router-link to="/" 
                              class="nav-link relative font-light text-charcoal/80 hover:text-charcoal transition-colors">
                            <span>Home</span>
                            <span class="nav-underline"></span>
                        </router-link>
                        <router-link to="/products" 
                              class="nav-link relative font-light text-charcoal/80 hover:text-charcoal transition-colors">
                            <span>Collections</span>
                            <span class="nav-underline"></span>
                        </router-link>
                        <router-link to="/collections" 
                              class="nav-link relative font-light text-charcoal/80 hover:text-charcoal transition-colors">
                            <span>Styles</span>
                            <span class="nav-underline"></span>
                        </router-link>
                        <router-link to="/about" 
                              class="nav-link relative font-light text-charcoal/80 hover:text-charcoal transition-colors">
                            <span>Our Story</span>
                            <span class="nav-underline"></span>
                        </router-link>
                        <router-link to="/contact" 
                              class="nav-link relative font-light text-charcoal/80 hover:text-charcoal transition-colors">
                            <span>Atelier</span>
                            <span class="nav-underline"></span>
                        </router-link>
                    </div>
                    
                    <!-- Right Actions -->
                    <div class="flex items-center space-x-3 sm:space-x-4 md:space-x-6">
                        <!-- Search -->
                        <button @click="showSearch = true" 
                                class="p-1.5 sm:p-2 hover:bg-sage-50 rounded-full transition-colors">
                            <svg class="w-4 h-4 sm:w-5 sm:h-5 text-charcoal/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" 
                                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </button>
                        
                        <!-- Cart -->
                        <router-link to="/cart" class="relative p-1.5 sm:p-2 hover:bg-sage-50 rounded-full transition-colors">
                            <svg class="w-4 h-4 sm:w-5 sm:h-5 text-charcoal/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" 
                                      d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                            <span v-if="cartCount > 0" 
                                  class="absolute -top-1 -right-1 bg-terracotta-500 text-white text-xs w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center font-light">
                                {{ cartCount }}
                            </span>
                        </router-link>
                        
                        <!-- Account - Hidden on mobile -->
                        <div v-if="isAuthenticated" class="relative hidden sm:block">
                            <button @click="showUserMenu = !showUserMenu" 
                                    class="flex items-center space-x-2 px-3 py-1.5 sm:px-4 sm:py-2 hover:bg-sage-50 rounded-full transition-colors">
                                <span class="font-light text-xs sm:text-sm text-charcoal/80">{{ userName }}</span>
                                <svg class="w-3 h-3 sm:w-4 sm:h-4 text-charcoal/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                        </div>
                        <div v-else class="hidden sm:flex items-center space-x-2 sm:space-x-3">
                            <button @click="showAuthModal = true" 
                                  class="font-light text-xs sm:text-sm text-charcoal/80 hover:text-charcoal transition-colors">
                                Sign In
                            </button>
                            <button @click="showAuthModal = true" 
                                  class="bg-charcoal text-cream px-3 py-1.5 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-light rounded-full hover:bg-charcoal/90 transition-all hover:shadow-lg">
                                Get Started
                            </button>
                        </div>
                        
                        <!-- Mobile Menu -->
                        <button @click="showMobileMenu = !showMobileMenu" class="lg:hidden p-1.5 sm:p-2">
                            <svg class="w-5 h-5 sm:w-6 sm:h-6 text-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" 
                                      d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            
            <!-- Mobile Menu -->
            <Transition name="slide-down">
                <div v-if="showMobileMenu" class="lg:hidden bg-white/95 backdrop-blur-md border-t border-sage-100 shadow-lg">
                    <div class="px-4 py-6 space-y-4">
                        <!-- Mobile Navigation Links -->
                        <router-link to="/" 
                              @click="showMobileMenu = false"
                              class="block font-medium text-charcoal hover:text-terracotta-600 transition-colors py-2">
                            Home
                        </router-link>
                        <router-link to="/products" 
                              @click="showMobileMenu = false"
                              class="block font-medium text-charcoal hover:text-terracotta-600 transition-colors py-2">
                            Collections
                        </router-link>
                        <router-link to="/collections" 
                              @click="showMobileMenu = false"
                              class="block font-medium text-charcoal hover:text-terracotta-600 transition-colors py-2">
                            Styles
                        </router-link>
                        <router-link to="/about" 
                              @click="showMobileMenu = false"
                              class="block font-medium text-charcoal hover:text-terracotta-600 transition-colors py-2">
                            Our Story
                        </router-link>
                        <router-link to="/contact" 
                              @click="showMobileMenu = false"
                              class="block font-medium text-charcoal hover:text-terracotta-600 transition-colors py-2">
                            Atelier
                        </router-link>
                    </div>
                </div>
            </Transition>
        </nav>
        
        <!-- Main Content -->
        <main class="pt-16 sm:pt-18 md:pt-20">
            <slot />
        </main>
        
        <!-- Artistic Footer -->
        <footer class="bg-charcoal text-cream/90 mt-32">
            <div class="relative">
                <!-- Decorative Wave -->
                <svg class="absolute -top-1 left-0 w-full" viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 30C240 10 480 10 720 30C960 50 1200 50 1440 30V60H0V30Z" fill="#2C2C2C"/>
                </svg>
                
                <div class="max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-12">
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                        <!-- Brand -->
                        <div>
                            <div class="mb-6">
                                <span class="font-serif text-3xl">Maison</span>
                                <span class="font-light text-xs tracking-[0.3em] uppercase block text-cream/60">Papiers</span>
                            </div>
                            <p class="font-light text-sm text-cream/70 leading-relaxed">
                                Curating exceptional wallpapers that transform spaces into artistic expressions of personal style.
                            </p>
                        </div>
                        
                        <!-- Quick Links -->
                        <div>
                            <h4 class="font-serif text-lg mb-6">Discover</h4>
                            <ul class="space-y-3">
                                <li><router-link to="/products" class="font-light text-sm text-cream/70 hover:text-cream transition-colors">New Arrivals</router-link></li>
                                <li><router-link to="/collections" class="font-light text-sm text-cream/70 hover:text-cream transition-colors">Best Sellers</router-link></li>
                                <li><a href="#" class="font-light text-sm text-cream/70 hover:text-cream transition-colors">Designer Collections</a></li>
                                <li><a href="#" class="font-light text-sm text-cream/70 hover:text-cream transition-colors">Sample Service</a></li>
                            </ul>
                        </div>
                        
                        <!-- Customer Care -->
                        <div>
                            <h4 class="font-serif text-lg mb-6">Customer Care</h4>
                            <ul class="space-y-3">
                                <li><a href="#" class="font-light text-sm text-cream/70 hover:text-cream transition-colors">Measurement Guide</a></li>
                                <li><a href="#" class="font-light text-sm text-cream/70 hover:text-cream transition-colors">Installation Tips</a></li>
                                <li><a href="#" class="font-light text-sm text-cream/70 hover:text-cream transition-colors">Care Instructions</a></li>
                                <li><router-link to="/contact" class="font-light text-sm text-cream/70 hover:text-cream transition-colors">Contact Us</router-link></li>
                            </ul>
                        </div>
                        
                        <!-- Newsletter -->
                        <div>
                            <h4 class="font-serif text-lg mb-6">Stay Inspired</h4>
                            <p class="font-light text-sm text-cream/70 mb-4">
                                Join our newsletter for exclusive previews and design inspiration.
                            </p>
                        </div>
                    </div>
                    
                    <!-- Bottom Bar -->
                    <div class="border-t border-cream/10 mt-12 pt-8">
                        <div class="flex flex-col md:flex-row justify-between items-center">
                            <p class="font-light text-xs text-cream/50">
                                &copy; 2024 Maison Papiers. All rights reserved.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useCart } from '@/composables/useCart.js'

const showUserMenu = ref(false)
const showMobileMenu = ref(false)
const showSearch = ref(false)
const showAuthModal = ref(false)
const scrolled = ref(false)

const { cartCount } = useCart()

// Mock authentication state
const isAuthenticated = ref(false)
const userName = ref('')

const handleScroll = () => {
    const scrollPosition = window.scrollY
    scrolled.value = scrollPosition > 50
}

onMounted(() => {
    window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.nav-link {
    position: relative;
}

.nav-underline {
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 0;
    height: 1px;
    background-color: currentColor;
    transition: width 0.3s ease;
}

.nav-link:hover .nav-underline {
    width: 100%;
}

.slide-down-enter-active, .slide-down-leave-active {
    transition: all 0.3s ease;
}

.slide-down-enter-from, .slide-down-leave-to {
    transform: translateY(-20px);
    opacity: 0;
}
</style>