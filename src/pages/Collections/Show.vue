<template>
    <AppLayout>
        <div v-if="loading" class="flex justify-center items-center h-64">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-sage-600"></div>
        </div>
        
        <div v-else-if="collection" class="min-h-screen bg-gray-50">
            <!-- Collection Hero Section -->
            <div class="relative bg-gradient-to-br from-sage-600 to-sage-700 overflow-hidden">
                <!-- Background Image -->
                <div class="absolute inset-0 opacity-20">
                    <img :src="collection.image" :alt="collection.name" class="w-full h-full object-cover">
                </div>
                
                <!-- Decorative Elements -->
                <div class="absolute inset-0 overflow-hidden">
                    <div class="absolute -top-16 -left-16 w-64 h-64 bg-white/5 rounded-full"></div>
                    <div class="absolute top-20 right-0 w-40 h-40 bg-sage-300/10 rounded-full"></div>
                    <div class="absolute bottom-0 left-1/3 w-56 h-56 bg-white/5 rounded-full translate-y-28"></div>
                </div>

                <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
                    <div class="max-w-3xl">
                        <!-- Breadcrumb -->
                        <nav class="mb-8">
                            <div class="flex items-center space-x-2 text-sage-100">
                                <router-link to="/" class="hover:text-white transition">Home</router-link>
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                                </svg>
                                <router-link to="/collections" class="hover:text-white transition">Collections</router-link>
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                                </svg>
                                <span class="text-white">{{ collection.name }}</span>
                            </div>
                        </nav>

                        <!-- Collection Info -->
                        <div class="mb-8">
                            <span v-if="collection.featured" class="inline-block px-3 py-1 bg-white/20 backdrop-blur text-white text-sm font-medium rounded-full mb-4">
                                Featured Collection
                            </span>
                            <h1 class="text-4xl sm:text-5xl font-bold text-white mb-6">{{ collection.name }}</h1>
                            <p class="text-xl text-sage-50 mb-6 leading-relaxed">{{ collection.description }}</p>
                            
                            <!-- Collection Stats -->
                            <div class="flex flex-wrap items-center gap-6 text-sage-100">
                                <div class="flex items-center gap-2">
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                    </svg>
                                    <span>{{ collection.products_count }} designs</span>
                                </div>
                                <div class="flex items-center gap-2">
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                    <span>Curated by {{ collection.created_by }}</span>
                                </div>
                                <div class="flex items-center gap-2">
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    <span>{{ formatDate(collection.created_date) }}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Bottom Wave -->
                <div class="absolute bottom-0 left-0 right-0">
                    <svg class="w-full h-12 text-white" preserveAspectRatio="none" viewBox="0 0 1200 120" fill="currentColor">
                        <path d="M0,60 C200,90 400,30 600,60 C800,90 1000,30 1200,60 L1200,120 L0,120 Z"></path>
                    </svg>
                </div>
            </div>

            <!-- Products Grid -->
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                <!-- Filter and Sort Bar -->
                <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                    <div>
                        <h2 class="text-2xl font-bold text-gray-900 mb-2">Products in this Collection</h2>
                        <p class="text-gray-600">{{ products.length }} wallpaper designs</p>
                    </div>
                    
                    <!-- Sort Options -->
                    <div class="flex items-center gap-4">
                        <select v-model="sortBy" @change="sortProducts" class="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500 focus:border-transparent">
                            <option value="name">Sort by Name</option>
                            <option value="price_low">Price: Low to High</option>
                            <option value="price_high">Price: High to Low</option>
                            <option value="rating">Highest Rated</option>
                            <option value="newest">Newest First</option>
                        </select>
                    </div>
                </div>

                <!-- Products Grid -->
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    <div v-for="product in sortedProducts" :key="product.id" class="bg-white rounded-lg shadow-sm hover:shadow-lg transition group">
                        <router-link :to="`/products/${product.slug}`" class="block">
                            <div class="relative overflow-hidden rounded-t-lg">
                                <img :src="product.image" :alt="product.name" class="w-full h-64 object-cover group-hover:scale-105 transition duration-300">
                                
                                <!-- Sale Badge -->
                                <div v-if="product.sale" class="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                                    Sale
                                </div>
                                
                                <!-- Stock Status -->
                                <div v-if="!product.in_stock" class="absolute top-3 right-3 bg-gray-800 text-white px-2 py-1 rounded-full text-xs font-semibold">
                                    Out of Stock
                                </div>
                            </div>
                            
                            <div class="p-5">
                                <h3 class="font-semibold text-gray-900 mb-2 group-hover:text-sage-600 transition">{{ product.name }}</h3>
                                <p class="text-sm text-gray-500 mb-2">by {{ product.designer }}</p>
                                
                                <!-- Rating -->
                                <div class="flex items-center gap-2 mb-3">
                                    <div class="flex items-center">
                                        <svg v-for="star in 5" :key="star" class="w-4 h-4" :class="star <= Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    </div>
                                    <span class="text-sm text-gray-600">{{ product.rating }} ({{ product.reviews }})</span>
                                </div>

                                <!-- Price and Add to Cart -->
                                <div class="flex justify-between items-center">
                                    <div class="flex items-center gap-2">
                                        <span class="text-lg font-bold text-gray-900">${{ product.price }}</span>
                                        <span v-if="product.original_price" class="text-sm text-gray-500 line-through">${{ product.original_price }}</span>
                                    </div>
                                    <button 
                                        @click.prevent="handleAddToCart(product)" 
                                        :disabled="!product.in_stock"
                                        :class="[
                                            'transition-colors p-2 rounded-lg',
                                            product.in_stock 
                                                ? (isInCart(product.id) ? 'text-green-600 hover:text-green-700 bg-green-50 hover:bg-green-100' : 'text-sage-600 hover:text-sage-700 bg-sage-50 hover:bg-sage-100')
                                                : 'text-gray-400 cursor-not-allowed'
                                        ]"
                                    >
                                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path v-if="isInCart(product.id)" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                                            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                        </svg>
                                    </button>
                                </div>
                                
                                <!-- Material and Dimensions -->
                                <div class="mt-3 pt-3 border-t border-gray-100">
                                    <div class="flex justify-between text-xs text-gray-500">
                                        <span>{{ product.material }}</span>
                                        <span>{{ product.dimensions.length }} sizes</span>
                                    </div>
                                </div>
                            </div>
                        </router-link>
                    </div>
                </div>

            </div>

            <!-- Related Collections -->
            <div class="bg-white py-12 sm:py-16">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 class="text-2xl font-bold text-gray-900 mb-8">Related Collections</h2>
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        <CollectionCard 
                            v-for="relatedCollection in relatedCollections" 
                            :key="relatedCollection.id" 
                            :collection="relatedCollection" 
                            link-type="collection"
                        />
                    </div>
                </div>
            </div>
        </div>

        <div v-else class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <h1 class="text-2xl font-bold text-gray-900 mb-4">Collection not found</h1>
            <p class="text-gray-600 mb-6">The collection you're looking for doesn't exist or may have been removed.</p>
            <router-link to="/collections" class="bg-sage-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-sage-700 transition">
                Browse All Collections
            </router-link>
        </div>
    </AppLayout>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import CollectionCard from '@/components/CollectionCard.vue'
import { getCollectionBySlug } from '@/services/mockData.js'
import { useCart } from '@/composables/useCart.js'

const props = defineProps({
    slug: String
})

const route = useRoute()
const loading = ref(true)
const collection = ref(null)
const products = ref([])
const { addToCart, isInCart } = useCart()
const sortBy = ref('name')

// Related collections data
const relatedCollections = [
    {
        id: 5,
        name: 'Vintage Revival',
        slug: 'vintage-revival',
        count: 15,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3'
    },
    {
        id: 6,
        name: 'Coastal Living',
        slug: 'coastal-living',
        count: 10,
        image: 'https://images.unsplash.com/photo-1533044309907-0fa3413da946?ixlib=rb-4.0.3'
    },
    {
        id: 7,
        name: 'Kids Wonderland',
        slug: 'kids-wonderland',
        count: 8,
        image: 'https://images.unsplash.com/photo-1615874959474-d609969a20ed?ixlib=rb-4.0.3'
    }
]

const slug = computed(() => props.slug || route.params.slug)

const sortedProducts = computed(() => {
    const sorted = [...products.value]
    
    switch (sortBy.value) {
        case 'price_low':
            return sorted.sort((a, b) => a.price - b.price)
        case 'price_high':
            return sorted.sort((a, b) => b.price - a.price)
        case 'rating':
            return sorted.sort((a, b) => b.rating - a.rating)
        case 'newest':
            return sorted.sort((a, b) => b.id - a.id)
        case 'name':
        default:
            return sorted.sort((a, b) => a.name.localeCompare(b.name))
    }
})

const sortProducts = () => {
    // Sorting is handled by computed property
}

const handleAddToCart = (product) => {
    if (product.in_stock) {
        const productWithDefaults = {
            ...product,
            dimensions: product.dimensions[0] || '24" x 36"'
        }
        addToCart(productWithDefaults, 1)
    }
}

const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    })
}

onMounted(async () => {
    try {
        loading.value = true
        const data = await getCollectionBySlug(slug.value)
        collection.value = data.collection
        products.value = data.products
    } catch (error) {
        console.error('Error loading collection:', error)
        collection.value = null
    } finally {
        loading.value = false
    }
})
</script>