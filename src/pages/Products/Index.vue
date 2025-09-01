<template>
    <AppLayout>
        <!-- Mobile-First Artistic Header Section -->
        <div class="relative overflow-hidden bg-gradient-to-br from-sage-700 via-sage-600 to-terracotta-600">
            <!-- Decorative background elements -->
            <div class="absolute inset-0 overflow-hidden">
                <div class="absolute -top-16 -left-16 w-32 h-32 sm:w-64 sm:h-64 bg-white/5 rounded-full sm:-translate-x-32 sm:-translate-y-32"></div>
                <div class="absolute top-10 -right-8 w-24 h-24 sm:top-20 sm:right-0 sm:w-40 sm:h-40 bg-terracotta-300/10 rounded-full sm:translate-x-20"></div>
                <div class="absolute -bottom-16 left-1/4 w-32 h-32 sm:bottom-0 sm:left-1/3 sm:w-56 sm:h-56 bg-sage-400/8 rounded-full sm:translate-y-28"></div>
            </div>
            
            <!-- Artistic pattern overlay -->
            <div class="absolute inset-0 opacity-5 sm:opacity-10">
                <svg class="w-full h-full" viewBox="0 0 400 300" fill="none">
                    <pattern id="artistic-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M20 0L40 20L20 40L0 20Z" fill="currentColor" opacity="0.3"/>
                        <circle cx="20" cy="20" r="3" fill="currentColor" opacity="0.5"/>
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#artistic-pattern)"/>
                </svg>
            </div>

            <div class="relative mx-auto px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 max-w-full sm:max-w-7xl">
                <div class="text-center text-white">
                    <!-- Mobile-First Artistic title -->
                    <div class="relative mb-6">
                        <h1 class="text-3xl font-bold leading-tight sm:text-4xl sm:leading-tight lg:text-5xl xl:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-white via-sage-100 to-terracotta-100">
                            Designer<br class="sm:hidden"> Wallpapers
                        </h1>
                        <!-- Decorative underline -->
                        <div class="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-24 h-0.5 sm:w-32 sm:h-1 bg-gradient-to-r from-transparent via-white/60 to-transparent rounded-full"></div>
                    </div>
                    
                    <p class="text-lg leading-relaxed opacity-90 mx-auto mb-8 max-w-xs sm:text-xl sm:max-w-2xl lg:max-w-3xl">
                        Discover our curated collection of 
                        <span class="font-semibold text-sage-200">premium wallpapers</span> 
                        from world-class designers
                    </p>

                    <!-- Mobile-First stats -->
                    <div class="grid grid-cols-3 gap-4 mt-8 max-w-sm mx-auto sm:max-w-none sm:flex sm:items-center sm:justify-center sm:gap-8 lg:gap-12 sm:mt-12">
                        <div class="text-center">
                            <div class="text-2xl font-bold text-white mb-1 sm:text-3xl lg:text-4xl">12+</div>
                            <div class="text-sage-200 text-xs uppercase tracking-wider sm:text-sm">Designs</div>
                        </div>
                        <div class="hidden sm:block w-px h-12 bg-white/20 lg:h-16"></div>
                        <div class="text-center">
                            <div class="text-2xl font-bold text-white mb-1 sm:text-3xl lg:text-4xl">5</div>
                            <div class="text-sage-200 text-xs uppercase tracking-wider sm:text-sm">Categories</div>
                        </div>
                        <div class="hidden sm:block w-px h-12 bg-white/20 lg:h-16"></div>
                        <div class="text-center">
                            <div class="text-2xl font-bold text-white mb-1 sm:text-3xl lg:text-4xl">4.8★</div>
                            <div class="text-sage-200 text-xs uppercase tracking-wider sm:text-sm">Rating</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Artistic bottom wave -->
            <div class="absolute bottom-0 left-0 right-0">
                <svg class="w-full h-8 sm:h-12 text-white" preserveAspectRatio="none" viewBox="0 0 1200 120" fill="currentColor">
                    <path d="M0,60 C200,90 400,30 600,60 C800,90 1000,30 1200,60 L1200,120 L0,120 Z"></path>
                </svg>
            </div>
        </div>

        <!-- Filters & Search -->
        <div class="bg-white border-b border-gray-200 sticky top-0 z-40 overflow-hidden">
            <div class="max-w-full sm:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div class="flex flex-col gap-4">
                    <!-- Search -->
                    <div class="relative w-full">
                        <input
                            v-model="searchQuery"
                            type="text"
                            placeholder="Search wallpapers..."
                            class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-sage-500 focus:border-transparent"
                        >
                        <svg class="absolute left-3 top-2.5 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>

                    <!-- Filters -->
                    <div class="flex flex-col sm:flex-row gap-3 w-full">
                        <select
                            v-model="selectedCategory"
                            class="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-sage-500 focus:border-transparent min-w-0"
                        >
                            <option value="">All Categories</option>
                            <option value="botanical">Botanical</option>
                            <option value="geometric">Geometric</option>
                            <option value="abstract">Abstract</option>
                            <option value="floral">Floral</option>
                            <option value="minimalist">Minimalist</option>
                        </select>

                        <select
                            v-model="sortBy"
                            class="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-sage-500 focus:border-transparent min-w-0"
                        >
                            <option value="newest">Newest First</option>
                            <option value="price_low">Price: Low to High</option>
                            <option value="price_high">Price: High to Low</option>
                            <option value="popular">Most Popular</option>
                        </select>
                    </div>
                </div>
            </div>
        </div>

        <!-- Products Grid -->
        <div class="max-w-full sm:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 overflow-hidden">
            <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
                <p class="text-gray-600 text-sm sm:text-base">
                    Showing {{ filteredProducts.length }} of {{ products.length }} wallpapers
                </p>
                <div class="flex gap-2 justify-end sm:justify-start">
                    <button 
                        @click="viewMode = 'grid'"
                        :class="viewMode === 'grid' ? 'bg-sage-600 text-white' : 'bg-gray-200 text-gray-700'"
                        class="p-2 rounded-lg transition"
                    >
                        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                        </svg>
                    </button>
                    <button 
                        @click="viewMode = 'list'"
                        :class="viewMode === 'list' ? 'bg-sage-600 text-white' : 'bg-gray-200 text-gray-700'"
                        class="p-2 rounded-lg transition"
                    >
                        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd" />
                        </svg>
                    </button>
                </div>
            </div>

            <!-- Mobile-First Grid View -->
            <div v-if="viewMode === 'grid'" class="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
                <div
                    v-for="product in paginatedProducts"
                    :key="product.id"
                    class="group bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100 max-w-sm mx-auto sm:max-w-none"
                >
                    <div class="relative aspect-square overflow-hidden cursor-pointer" @click="openQuickView(product)">
                        <img
                            :src="product.image"
                            :alt="product.name"
                            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        >
                        <div class="absolute top-2 left-2 sm:top-3 sm:left-3">
                            <span class="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium text-gray-700">
                                {{ product.category }}
                            </span>
                        </div>
                        <div class="absolute top-2 right-2 sm:top-3 sm:right-3">
                            <button @click.stop class="bg-white/90 backdrop-blur-sm p-1.5 sm:p-2 rounded-full hover:bg-white transition">
                                <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                            </button>
                        </div>
                        <!-- Quick view overlay -->
                        <div class="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                            <div class="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 backdrop-blur-sm px-3 py-1.5 sm:px-4 sm:py-2 rounded-full">
                                <span class="text-xs sm:text-sm font-medium text-gray-800">Quick View</span>
                            </div>
                        </div>
                    </div>
                    <div class="p-3 sm:p-4">
                        <router-link :to="`/products/${product.slug}`">
                            <h3 class="font-semibold text-gray-900 mb-1 group-hover:text-sage-600 transition text-sm sm:text-base">
                                {{ product.name }}
                            </h3>
                        </router-link>
                        <p class="text-xs sm:text-sm text-gray-500 mb-2">by {{ product.designer }}</p>
                        <div class="flex items-center justify-between">
                            <span class="text-base sm:text-lg font-bold text-gray-900">${{ product.price }}</span>
                            <div class="flex items-center gap-1">
                                <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                                <span class="text-xs sm:text-sm text-gray-600">{{ product.rating }}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- List View -->
            <div v-else class="space-y-4">
                <div
                    v-for="product in paginatedProducts"
                    :key="product.id"
                    class="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-100"
                >
                    <router-link :to="`/products/${product.slug}`" class="block p-6">
                        <div class="flex gap-6">
                            <div class="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                                <img
                                    :src="product.image"
                                    :alt="product.name"
                                    class="w-full h-full object-cover"
                                >
                            </div>
                            <div class="flex-1">
                                <div class="flex justify-between items-start">
                                    <div>
                                        <h3 class="text-lg font-semibold text-gray-900 hover:text-sage-600 transition">
                                            {{ product.name }}
                                        </h3>
                                        <p class="text-sm text-gray-500 mb-2">by {{ product.designer }}</p>
                                        <span class="inline-block bg-gray-100 px-2 py-1 rounded-full text-xs font-medium text-gray-600 mb-2">
                                            {{ product.category }}
                                        </span>
                                        <p class="text-sm text-gray-600 mb-2">{{ product.dimensions }}</p>
                                    </div>
                                    <div class="text-right">
                                        <div class="text-xl font-bold text-gray-900 mb-2">${{ product.price }}</div>
                                        <div class="flex items-center gap-1">
                                            <svg class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                            <span class="text-sm text-gray-600">{{ product.rating }}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </router-link>
                </div>
            </div>

            <!-- Mobile-First Pagination -->
            <div class="mt-8 sm:mt-12">
                <!-- Mobile Pagination -->
                <div class="flex justify-between items-center sm:hidden">
                    <button
                        @click="currentPage = Math.max(1, currentPage - 1)"
                        :disabled="currentPage === 1"
                        class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                        </svg>
                        Prev
                    </button>
                    
                    <span class="text-sm text-gray-600">
                        {{ currentPage }} of {{ totalPages }}
                    </span>
                    
                    <button
                        @click="currentPage = Math.min(totalPages, currentPage + 1)"
                        :disabled="currentPage === totalPages"
                        class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Next
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>

                <!-- Desktop Pagination -->
                <nav class="hidden sm:flex justify-center">
                    <div class="flex space-x-1">
                        <button
                            @click="currentPage = Math.max(1, currentPage - 1)"
                            :disabled="currentPage === 1"
                            class="px-3 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Previous
                        </button>
                        
                        <button
                            v-for="page in visiblePages"
                            :key="page"
                            @click="currentPage = page"
                            :class="page === currentPage ? 'bg-sage-600 text-white' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'"
                            class="px-3 py-2 rounded-lg text-sm font-medium transition"
                        >
                            {{ page }}
                        </button>
                        
                        <button
                            @click="currentPage = Math.min(totalPages, currentPage + 1)"
                            :disabled="currentPage === totalPages"
                            class="px-3 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Next
                        </button>
                    </div>
                </nav>
            </div>
        </div>

        <!-- Quick View Modal -->
        <Teleport to="body">
            <div v-if="quickViewProduct" class="fixed inset-0 z-[9999] flex items-start sm:items-center justify-center pt-4 sm:p-0">
                <!-- Backdrop -->
                <div 
                    class="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
                    @click="closeQuickView"
                ></div>
                
                <!-- Modal -->
                <div class="relative bg-white w-full max-w-full sm:max-w-4xl rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden animate-slide-up sm:animate-none max-h-[95vh] sm:max-h-[90vh] flex flex-col">
                    <!-- Modal content - same as in Laravel app -->
                    <div class="flex items-center justify-between p-4 border-b border-gray-100 sm:hidden">
                        <h3 class="text-lg font-semibold text-gray-900">Quick View</h3>
                        <button @click="closeQuickView" class="p-2 hover:bg-gray-100 rounded-full transition">
                            <svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    <button @click="closeQuickView" class="hidden sm:block absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition">
                        <svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    <div class="flex-1 overflow-y-auto p-6">
                        <div v-if="quickViewProduct" class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div class="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                                <img :src="quickViewProduct.image" :alt="quickViewProduct.name" class="w-full h-full object-cover">
                            </div>
                            <div>
                                <h2 class="text-2xl font-bold text-gray-900 mb-4">{{ quickViewProduct.name }}</h2>
                                <p class="text-lg text-gray-600 mb-4">by {{ quickViewProduct.designer }}</p>
                                <p class="text-3xl font-bold text-gray-900 mb-6">${{ quickViewProduct.price }}</p>
                                <p class="text-gray-600 mb-6">{{ quickViewProduct.description }}</p>
                                <div class="flex gap-4">
                                    <router-link 
                                        :to="`/products/${quickViewProduct.slug}`"
                                        class="flex-1 bg-sage-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-sage-700 transition text-center"
                                    >
                                        View Details
                                    </router-link>
                                    <button @click="handleAddToCart(quickViewProduct)" class="flex-1 border-2 border-sage-600 text-sage-600 py-3 px-6 rounded-lg font-medium hover:bg-sage-50 transition">
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Teleport>
    </AppLayout>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import { useCart } from '@/composables/useCart.js'
import { getAllProducts } from '@/services/mockData.js'

const products = ref([])
const searchQuery = ref('')
const selectedCategory = ref('')
const sortBy = ref('newest')
const viewMode = ref('grid')
const currentPage = ref(1)
const itemsPerPage = 12

const quickViewProduct = ref(null)

const filteredProducts = computed(() => {
    let filtered = [...products.value]

    if (searchQuery.value) {
        const query = searchQuery.value.toLowerCase()
        filtered = filtered.filter(product =>
            product.name.toLowerCase().includes(query) ||
            product.designer.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query)
        )
    }

    if (selectedCategory.value) {
        filtered = filtered.filter(product =>
            product.category.toLowerCase() === selectedCategory.value.toLowerCase()
        )
    }

    switch (sortBy.value) {
        case 'price_low':
            filtered.sort((a, b) => a.price - b.price)
            break
        case 'price_high':
            filtered.sort((a, b) => b.price - a.price)
            break
        case 'popular':
            filtered.sort((a, b) => b.rating - a.rating)
            break
        case 'newest':
        default:
            filtered.sort((a, b) => b.id - a.id)
            break
    }

    return filtered
})

const totalPages = computed(() => Math.ceil(filteredProducts.value.length / itemsPerPage))

const paginatedProducts = computed(() => {
    const start = (currentPage.value - 1) * itemsPerPage
    return filteredProducts.value.slice(start, start + itemsPerPage)
})

const visiblePages = computed(() => {
    const pages = []
    const total = totalPages.value
    const current = currentPage.value
    
    if (total <= 7) {
        for (let i = 1; i <= total; i++) {
            pages.push(i)
        }
    } else {
        if (current <= 4) {
            for (let i = 1; i <= 5; i++) pages.push(i)
            pages.push('...')
            pages.push(total)
        } else if (current >= total - 3) {
            pages.push(1)
            pages.push('...')
            for (let i = total - 4; i <= total; i++) pages.push(i)
        } else {
            pages.push(1)
            pages.push('...')
            for (let i = current - 1; i <= current + 1; i++) pages.push(i)
            pages.push('...')
            pages.push(total)
        }
    }
    
    return pages.filter(page => page !== '...' || pages.indexOf(page) === pages.lastIndexOf(page))
})

const openQuickView = (product) => {
    quickViewProduct.value = product
    document.body.style.overflow = 'hidden'
}

const closeQuickView = () => {
    quickViewProduct.value = null
    document.body.style.overflow = 'auto'
}

const { addToCart, isInCart } = useCart()

const handleAddToCart = (product) => {
    addToCart(product, 1)
}

watch([searchQuery, selectedCategory, sortBy], () => {
    currentPage.value = 1
})

onMounted(async () => {
    try {
        products.value = await getAllProducts()
    } catch (error) {
        console.error('Error loading products:', error)
    }
})
</script>