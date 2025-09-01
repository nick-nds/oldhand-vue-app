<template>
    <AppLayout>
        <div v-if="loading" class="flex justify-center items-center h-64">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
        
        <div v-else-if="product" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <!-- Product Images -->
                <div class="space-y-4">
                    <div class="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                        <img 
                            :src="selectedImage" 
                            :alt="product.name" 
                            class="w-full h-full object-cover"
                        >
                    </div>
                    <div v-if="product.gallery && product.gallery.length > 1" class="grid grid-cols-4 gap-2">
                        <button 
                            v-for="(image, index) in product.gallery" 
                            :key="index"
                            @click="selectedImage = image"
                            :class="selectedImage === image ? 'ring-2 ring-primary-600' : 'ring-1 ring-gray-200'"
                            class="aspect-square bg-gray-100 rounded-lg overflow-hidden hover:ring-2 hover:ring-primary-400 transition"
                        >
                            <img 
                                :src="image" 
                                :alt="`${product.name} view ${index + 1}`"
                                class="w-full h-full object-cover"
                            >
                        </button>
                    </div>
                </div>

                <!-- Product Details -->
                <div class="space-y-6">
                    <div>
                        <h1 class="text-3xl font-bold text-gray-900 mb-2">{{ product.name }}</h1>
                        <p class="text-lg text-gray-600">by {{ product.designer }}</p>
                        <div class="flex items-center mt-2">
                            <div class="flex items-center">
                                <svg v-for="i in 5" :key="i" 
                                     :class="i <= Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'" 
                                     class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                                </svg>
                            </div>
                            <span class="ml-2 text-sm text-gray-600">{{ product.rating }} ({{ product.reviews }} reviews)</span>
                        </div>
                    </div>

                    <div class="text-3xl font-bold text-gray-900">${{ product.price }}</div>

                    <div class="prose text-gray-600">
                        <p>{{ product.description }}</p>
                    </div>

                    <!-- Product Specs -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div class="bg-gray-50 p-4 rounded-lg">
                            <h4 class="font-semibold text-gray-900 mb-2">Specifications</h4>
                            <ul class="space-y-1 text-sm text-gray-600">
                                <li><strong>Dimensions:</strong> {{ product.dimensions }}</li>
                                <li><strong>Material:</strong> {{ product.material }}</li>
                                <li><strong>Finish:</strong> {{ product.finish }}</li>
                                <li><strong>Installation:</strong> {{ product.installation }}</li>
                            </ul>
                        </div>
                        <div class="bg-gray-50 p-4 rounded-lg">
                            <h4 class="font-semibold text-gray-900 mb-2">Features</h4>
                            <ul class="space-y-1 text-sm text-gray-600">
                                <li v-for="feature in product.features" :key="feature">• {{ feature }}</li>
                            </ul>
                        </div>
                    </div>

                    <!-- Color Palette -->
                    <div v-if="product.colors && product.colors.length">
                        <h4 class="font-semibold text-gray-900 mb-2">Color Palette</h4>
                        <div class="flex gap-2">
                            <div 
                                v-for="color in product.colors" 
                                :key="color"
                                :style="{ backgroundColor: color }"
                                class="w-8 h-8 rounded-full border-2 border-white shadow-sm ring-1 ring-gray-200"
                                :title="color"
                            ></div>
                        </div>
                    </div>

                    <!-- Add to Cart -->
                    <div class="flex gap-4">
                        <button 
                            @click="handleAddToCart"
                            class="flex-1 bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition flex items-center justify-center gap-2"
                        >
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path v-if="isInCart(product.id)" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                                <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            {{ isInCart(product.id) ? 'Added to Cart' : 'Add to Cart' }}
                        </button>
                        <button class="px-6 py-3 border-2 border-primary-600 text-primary-600 rounded-lg font-medium hover:bg-primary-50 transition">
                            Sample
                        </button>
                    </div>
                </div>
            </div>

            <!-- Related Products -->
            <div v-if="relatedProducts && relatedProducts.length" class="mt-16">
                <h2 class="text-2xl font-bold text-gray-900 mb-8">You might also like</h2>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div v-for="relatedProduct in relatedProducts" :key="relatedProduct.id" 
                         class="bg-white rounded-lg shadow-sm hover:shadow-lg transition">
                        <router-link :to="`/products/${relatedProduct.slug}`">
                            <div class="aspect-square bg-gray-100 rounded-t-lg overflow-hidden">
                                <img :src="relatedProduct.image" :alt="relatedProduct.name" 
                                     class="w-full h-full object-cover hover:scale-105 transition duration-300">
                            </div>
                            <div class="p-4">
                                <h3 class="font-semibold text-gray-900 mb-1">{{ relatedProduct.name }}</h3>
                                <p class="text-sm text-gray-500 mb-2">{{ relatedProduct.designer }}</p>
                                <div class="text-lg font-bold text-gray-900">${{ relatedProduct.price }}</div>
                            </div>
                        </router-link>
                    </div>
                </div>
            </div>
        </div>

        <div v-else class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <h1 class="text-2xl font-bold text-gray-900 mb-4">Product not found</h1>
            <p class="text-gray-600 mb-6">The product you're looking for doesn't exist or may have been removed.</p>
            <router-link to="/products" class="bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition">
                Browse All Products
            </router-link>
        </div>
    </AppLayout>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import { useCart } from '@/composables/useCart.js'
import { getProductBySlug, getRelatedProducts } from '@/services/mockData.js'

const props = defineProps({
    slug: String
})

const route = useRoute()
const { addToCart, isInCart } = useCart()

const loading = ref(true)
const product = ref(null)
const relatedProducts = ref([])
const selectedImage = ref('')

const slug = computed(() => props.slug || route.params.slug)

const handleAddToCart = () => {
    if (product.value) {
        addToCart(product.value, 1)
    }
}

onMounted(async () => {
    try {
        loading.value = true
        product.value = await getProductBySlug(slug.value)
        selectedImage.value = product.value.gallery ? product.value.gallery[0] : product.value.image
        
        if (product.value) {
            relatedProducts.value = await getRelatedProducts(product.value.id)
        }
    } catch (error) {
        console.error('Error loading product:', error)
        product.value = null
    } finally {
        loading.value = false
    }
})
</script>