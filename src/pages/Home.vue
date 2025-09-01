<template>
    <AppLayout>
        <!-- Hero Section - Mobile First Design -->
        <section class="relative min-h-screen overflow-hidden">
            <!-- Background Image -->
            <div class="absolute inset-0">
                <img src="https://images.unsplash.com/photo-1615880484746-a134be9a6ecf?ixlib=rb-4.0.3" 
                     alt="Artistic wallpaper" 
                     class="w-full h-full object-cover object-center"
                     :style="{ transform: `translateY(${scrollY * 0.3}px)` }">
                <!-- Mobile-optimized overlay -->
                <div class="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/60 to-charcoal/90"></div>
            </div>

            
            <!-- Content Container -->
            <div class="relative min-h-screen flex flex-col justify-center px-4 py-20">
                <div class="text-center animate-fade-in">
                    
                    <!-- Mobile Badge -->
                    <div class="mb-6">
                        <span class="inline-block bg-white/15 backdrop-blur-md text-white px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase border border-white/30 shadow-lg">
                            Premium Designer Wallpapers
                        </span>
                    </div>
                    
                    <!-- Mobile-First Typography -->
                    <div class="mb-6">
                        <h1 class="font-display font-bold text-white leading-[0.85] tracking-tight mb-3 relative z-10">
                            <span class="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl drop-shadow-2xl">TRANSFORM</span>
                            <span class="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif italic text-cream/95 drop-shadow-2xl">your space</span>
                        </h1>
                    </div>
                    
                    <!-- Description - Isolated with background -->
                    <div class="relative z-20 mb-8 sm:mb-10 md:mb-12">
                        <p class="font-sans font-medium text-white leading-relaxed max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl xl:max-w-3xl mx-auto text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl drop-shadow-2xl bg-charcoal/20 backdrop-blur-sm rounded-2xl px-6 py-4">
                            From minimalist elegance to bold artistic statements—discover wallpapers that speak your language
                        </p>
                    </div>
                    
                    <!-- Mobile-First CTAs -->
                    <div class="flex flex-col gap-3 mb-10 max-w-xs mx-auto sm:max-w-sm md:max-w-md">
                        <router-link to="/products" 
                              class="group bg-white text-charcoal px-8 py-4 rounded-full font-bold hover:bg-white/95 transition-all hover:shadow-2xl inline-flex items-center justify-center text-base sm:text-lg transform hover:scale-105 shadow-lg">
                            <span>EXPLORE COLLECTION</span>
                            <svg class="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </router-link>
                        
                        <button class="group border-2 border-white/80 text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-charcoal transition-all text-base backdrop-blur-sm transform hover:scale-105">
                            <span class="flex items-center justify-center">
                                <svg class="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M8 5v14l11-7z"/>
                                </svg>
                                VIEW SAMPLES
                            </span>
                        </button>
                    </div>
                    
                    <!-- Mobile Trust Indicators -->
                    <div class="grid grid-cols-3 gap-3 max-w-sm mx-auto sm:max-w-md md:max-w-lg lg:max-w-2xl">
                        <!-- Customers -->
                        <div class="bg-white/10 backdrop-blur-md border border-white/25 rounded-xl p-3 sm:p-4 text-center hover:bg-white/15 transition-all duration-300">
                            <div class="font-bold text-xl sm:text-2xl md:text-3xl text-white mb-1">10K+</div>
                            <div class="text-xs sm:text-sm font-semibold text-white/90 uppercase tracking-wide">Customers</div>
                        </div>
                        
                        <!-- Designs -->
                        <div class="bg-white/10 backdrop-blur-md border border-white/25 rounded-xl p-3 sm:p-4 text-center hover:bg-white/15 transition-all duration-300">
                            <div class="font-bold text-xl sm:text-2xl md:text-3xl text-white mb-1">500+</div>
                            <div class="text-xs sm:text-sm font-semibold text-white/90 uppercase tracking-wide">Designs</div>
                        </div>
                        
                        <!-- Rating -->
                        <div class="bg-white/10 backdrop-blur-md border border-white/25 rounded-xl p-3 sm:p-4 text-center hover:bg-white/15 transition-all duration-300">
                            <div class="flex items-center justify-center mb-1">
                                <div class="font-bold text-xl sm:text-2xl md:text-3xl text-white mr-1">5</div>
                                <div class="text-lg sm:text-xl md:text-2xl text-yellow-300">★</div>
                            </div>
                            <div class="text-xs sm:text-sm font-semibold text-white/90 uppercase tracking-wide">Rating</div>
                        </div>
                    </div>
                    
                    <!-- Mobile Quick Features -->
                    <div class="mt-8 flex justify-center gap-6 text-white/80 text-xs sm:text-sm">
                        <div class="flex items-center">
                            <svg class="w-4 h-4 mr-1 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                            </svg>
                            Free Samples
                        </div>
                        <div class="flex items-center">
                            <svg class="w-4 h-4 mr-1 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                            </svg>
                            Fast Shipping
                        </div>
                        <div class="flex items-center">
                            <svg class="w-4 h-4 mr-1 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                            </svg>
                            Easy Returns
                        </div>
                    </div>
                </div>
            </div>

            <!-- Mobile Scroll Indicator -->
            <div class="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
                <div class="flex flex-col items-center text-white/60">
                    <span class="text-xs font-medium mb-2 uppercase tracking-wider">Scroll Down</span>
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </div>
            </div>
        </section>
        
        <!-- Featured Collections Grid -->
        <section class="py-12 sm:py-16 md:py-20 bg-white overflow-x-hidden">
            <div class="max-w-full sm:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            </div>
        </section>
        
        <!-- Updated Featured Collections -->
        <section class="py-12 sm:py-16 md:py-20 bg-gray-50 overflow-x-hidden">
            <div class="max-w-full sm:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-8 sm:mb-12 md:mb-16 animate-slide-up">
                    <span class="font-medium text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase text-sage-600">Curated Selection</span>
                    <h2 class="font-serif font-bold text-3xl sm:text-4xl md:text-5xl text-charcoal mt-2 sm:mt-4">Featured Collections</h2>
                </div>
                
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    <router-link 
                        v-for="(collection, index) in featuredCategories" 
                        :key="collection.id"
                        :to="`/collections/${collection.slug}`"
                        class="group cursor-pointer animate-slide-up block"
                        :style="{ animationDelay: `${index * 0.1}s` }">
                        <div class="relative overflow-hidden rounded-lg aspect-[4/5] shadow-xl hover:shadow-2xl transition-shadow duration-300">
                            <img :src="collection.image" 
                                 :alt="collection.name" 
                                 class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                            
                            <!-- Always visible gradient overlay for text readability -->
                            <div class="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent"></div>
                            
                            <!-- Enhanced hover overlay -->
                            <div class="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            
                            <!-- Always visible prominent text -->
                            <div class="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8">
                                <div class="bg-white/10 backdrop-blur-md rounded-xl p-4 sm:p-5 border border-white/20 transform group-hover:scale-105 transition-transform duration-300">
                                    <h3 class="font-serif font-bold text-xl sm:text-2xl md:text-3xl text-white mb-2 sm:mb-3 drop-shadow-lg">{{ collection.name }}</h3>
                                    <p class="font-medium text-white/90 text-sm sm:text-base mb-3 sm:mb-4 drop-shadow">{{ collection.description }}</p>
                                    <div class="flex items-center justify-between">
                                        <div class="flex items-center text-white group-hover:text-cream transition-colors">
                                            <span class="font-semibold text-sm sm:text-base">Explore Collection</span>
                                            <svg class="w-4 h-4 sm:w-5 sm:h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        </div>
                                        <div class="bg-white/20 rounded-full p-2 group-hover:bg-white/30 transition-colors">
                                            <svg class="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </router-link>
                </div>
            </div>
        </section>
        
        <!-- Design Philosophy Section -->
        <section class="py-12 sm:py-16 md:py-20 lg:py-24 bg-sage-50/30">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
                    <div class="order-2 lg:order-1">
                        <span class="font-medium text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase text-sage-600">Our Philosophy</span>
                        <h2 class="font-serif font-bold text-3xl sm:text-4xl md:text-5xl text-charcoal mt-2 sm:mt-4 mb-4 sm:mb-6">Artistry Meets Living</h2>
                        <p class="font-normal text-sm sm:text-base text-charcoal/70 leading-relaxed mb-4 sm:mb-6">
                            Each wallpaper in our collection is carefully selected from renowned designers and artisans worldwide. 
                            We believe your walls should tell a story—one of sophistication, creativity, and personal style.
                        </p>
                        <p class="font-normal text-sm sm:text-base text-charcoal/70 leading-relaxed mb-6 sm:mb-8">
                            From delicate botanicals to bold geometrics, our curated selection transforms ordinary spaces 
                            into extraordinary environments that inspire and delight.
                        </p>
                        <router-link to="/about" 
                              class="inline-flex items-center text-charcoal font-medium hover:text-terracotta-600 transition-colors group text-sm sm:text-base">
                            <span>Learn Our Story</span>
                            <svg class="w-4 h-4 sm:w-5 sm:h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </router-link>
                    </div>
                    <div class="order-1 lg:order-2">
                        <div class="relative">
                            <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3" 
                                 alt="Interior design" 
                                 class="rounded-lg shadow-2xl w-full">
                            <div class="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 md:-bottom-8 md:-left-8 bg-terracotta-500 text-white p-4 sm:p-6 md:p-8 rounded-lg max-w-[120px] sm:max-w-[150px] md:max-w-xs">
                                <p class="font-serif text-xl sm:text-2xl mb-1 sm:mb-2">2000+</p>
                                <p class="font-light text-xs sm:text-sm">Unique Designs</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- New Arrivals Carousel -->
        <section class="py-12 sm:py-16 md:py-20 lg:py-24">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex flex-col sm:flex-row sm:justify-between sm:items-end mb-8 sm:mb-12">
                    <div class="mb-4 sm:mb-0">
                        <span class="font-medium text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase text-sage-600">Fresh Designs</span>
                        <h2 class="font-serif font-bold text-3xl sm:text-4xl md:text-5xl text-charcoal mt-2 sm:mt-4">New Arrivals</h2>
                    </div>
                    <router-link to="/products" 
                          class="text-charcoal font-light hover:text-terracotta-600 transition-colors flex items-center group text-sm sm:text-base">
                        <span>View All</span>
                        <svg class="w-4 h-4 sm:w-5 sm:h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </router-link>
                </div>
                
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
                    <div v-for="product in featuredProducts" :key="product.id" class="bg-white rounded-lg shadow-sm hover:shadow-lg transition">
                        <router-link :to="`/products/${product.slug}`">
                            <div class="aspect-w-1 aspect-h-1">
                                <img :src="product.image" :alt="product.name" class="w-full h-64 object-cover rounded-t-lg">
                            </div>
                            <div class="p-4">
                                <h3 class="font-semibold text-gray-900 mb-2">{{ product.name }}</h3>
                                <p class="text-sm text-gray-500 mb-2">{{ product.designer }}</p>
                                <div class="flex justify-between items-center">
                                    <span class="text-lg font-bold text-gray-900">${{ product.price }}</span>
                                    <button @click.prevent="handleAddToCart(product)" :class="[
                                        'transition-colors',
                                        isInCart(product.id) ? 'text-green-600 hover:text-green-700' : 'text-primary-600 hover:text-primary-700'
                                    ]">
                                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path v-if="isInCart(product.id)" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                                            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </router-link>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Style Inspiration -->
        <section class="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-br from-sage-50/50 to-terracotta-50/30">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-8 sm:mb-12 md:mb-16">
                    <span class="font-medium text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase text-sage-600">Get Inspired</span>
                    <h2 class="font-serif font-bold text-3xl sm:text-4xl md:text-5xl text-charcoal mt-2 sm:mt-4">Style Your Space</h2>
                </div>
                
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    <div v-for="style in styleGuides" :key="style.id" class="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                        <img :src="style.image" 
                             :alt="style.title" 
                             class="w-full h-48 sm:h-56 md:h-64 object-cover">
                        <div class="p-4 sm:p-6 md:p-8">
                            <span class="text-terracotta-600 text-xs font-light uppercase tracking-wider">{{ style.category }}</span>
                            <h3 class="font-serif text-xl sm:text-2xl text-charcoal mt-2 mb-3 sm:mb-4">{{ style.title }}</h3>
                            <p class="font-light text-charcoal/70 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4">{{ style.description }}</p>
                            <a href="#" class="inline-flex items-center text-charcoal font-light hover:text-terracotta-600 transition-colors group text-sm">
                                <span>Read More</span>
                                <svg class="w-3 h-3 sm:w-4 sm:h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Newsletter CTA -->
        <section class="py-12 sm:py-16 md:py-20 lg:py-24">
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 class="font-serif font-bold text-3xl sm:text-4xl md:text-5xl text-charcoal mb-4 sm:mb-6">Stay in the Loop</h2>
                <p class="font-normal text-charcoal/70 text-base sm:text-lg mb-8 sm:mb-12 max-w-2xl mx-auto">
                    Be the first to know about new collections, designer collaborations, and exclusive offers.
                </p>
                <form @submit.prevent="subscribeNewsletter" class="flex flex-col gap-3 sm:flex-row sm:gap-4 max-w-sm sm:max-w-md mx-auto">
                    <input type="email" 
                           v-model="email"
                           placeholder="Enter your email" 
                           class="flex-1 px-4 py-3 sm:px-6 sm:py-4 border border-sage-200 rounded-full font-normal focus:outline-none focus:border-sage-400 text-sm sm:text-base">
                    <button type="submit" 
                            class="bg-charcoal text-cream px-6 py-3 sm:px-8 sm:py-4 rounded-full font-medium hover:bg-charcoal/90 transition-colors text-sm sm:text-base">
                        Subscribe
                    </button>
                </form>
            </div>
        </section>
    </AppLayout>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import CollectionCard from '@/components/CollectionCard.vue'
import { useCart } from '@/composables/useCart.js'
import { getFeaturedCategories, getFeaturedProducts, getStyleGuides } from '@/services/mockData.js'

const featuredCategories = ref([])
const featuredProducts = ref([])
const styleGuides = ref([])
const scrollY = ref(0)
const email = ref('')

const { addToCart, isInCart } = useCart()

const handleScroll = () => {
    scrollY.value = window.scrollY
}

const subscribeNewsletter = () => {
    if (email.value) {
        console.log('Newsletter subscription:', email.value)
        email.value = ''
    }
}

const handleAddToCart = (product) => {
    // Add some default properties for home page products
    const productWithDefaults = {
        ...product,
        dimensions: product.dimensions || '24" x 36"', 
        designer: product.designer || 'Unknown'
    }
    addToCart(productWithDefaults, 1)
}

onMounted(async () => {
    try {
        featuredCategories.value = await getFeaturedCategories(3)
        featuredProducts.value = await getFeaturedProducts(4)
        styleGuides.value = await getStyleGuides()
        window.addEventListener('scroll', handleScroll)
    } catch (error) {
        console.error('Error loading data:', error)
    }
})

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.animate-fade-in {
    animation: fadeIn 1s ease-out;
}

.animate-slide-up {
    animation: slideUp 0.8s ease-out;
    animation-fill-mode: both;
}

@keyframes slideUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>
