<template>
    <div class="group relative">
        <!-- Main Card Container -->
        <div class="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-[1.02]">
            
            <!-- Image Container with Artistic Frame -->
            <div class="relative">
                <!-- Decorative Frame -->
                <div class="absolute inset-0 bg-gradient-to-br from-sage-100 via-transparent to-terracotta-50 opacity-20"></div>
                
                <!-- Image with Artistic Border -->
                <div class="relative m-3 sm:m-4 rounded-xl overflow-hidden">
                    <div class="aspect-[3/4] relative">
                        <img :src="product.image" 
                             :alt="product.name"
                             class="w-full h-full object-cover transition-all duration-700 group-hover:scale-110">
                        
                        <!-- Artistic Overlay Pattern -->
                        <div class="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        
                        <!-- Corner Decorations -->
                        <div class="absolute top-2 left-2 w-6 h-6 border-l-2 border-t-2 border-white/60 rounded-tl-lg"></div>
                        <div class="absolute top-2 right-2 w-6 h-6 border-r-2 border-t-2 border-white/60 rounded-tr-lg"></div>
                        <div class="absolute bottom-2 left-2 w-6 h-6 border-l-2 border-b-2 border-white/60 rounded-bl-lg"></div>
                        <div class="absolute bottom-2 right-2 w-6 h-6 border-r-2 border-b-2 border-white/60 rounded-br-lg"></div>
                    </div>
                    
                    <!-- Status Badges -->
                    <div class="absolute top-3 left-3 flex gap-2">
                        <span v-if="product.isNew" 
                              class="bg-gradient-to-r from-terracotta-500 to-terracotta-600 text-white px-3 py-1 rounded-full text-xs font-bold tracking-wider shadow-lg backdrop-blur-sm">
                            NEW
                        </span>
                        <span v-if="product.isBestseller" 
                              class="bg-gradient-to-r from-sage-600 to-sage-700 text-white px-3 py-1 rounded-full text-xs font-bold tracking-wider shadow-lg backdrop-blur-sm">
                            BESTSELLER
                        </span>
                    </div>
                    
                    <!-- Quick Actions Overlay -->
                    <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div class="flex gap-3">
                            <button @click="$emit('quickView', product)" class="bg-white/95 backdrop-blur-sm text-charcoal p-3 rounded-full shadow-xl hover:shadow-2xl transform hover:scale-110 transition-all duration-300">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                            </button>
                            <button class="bg-white/95 backdrop-blur-sm text-charcoal p-3 rounded-full shadow-xl hover:shadow-2xl transform hover:scale-110 transition-all duration-300">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Product Information -->
            <div class="p-4 sm:p-5 pt-2">
                <!-- Category & Collection -->
                <div class="flex items-center justify-between mb-2">
                    <span class="text-xs font-medium uppercase tracking-wider text-sage-600 bg-sage-50 px-2 py-1 rounded-full">
                        {{ product.category }}
                    </span>
                    <div class="flex items-center gap-1">
                        <div class="w-2 h-2 rounded-full bg-terracotta-400"></div>
                        <div class="w-2 h-2 rounded-full bg-sage-400"></div>
                        <div class="w-2 h-2 rounded-full bg-charcoal/30"></div>
                    </div>
                </div>
                
                <!-- Product Name -->
                <router-link :to="`/products/${product.slug}`">
                    <h3 class="font-serif font-bold text-lg sm:text-xl text-charcoal mb-1 group-hover:text-terracotta-700 transition-colors duration-300 cursor-pointer">
                        {{ product.name }}
                    </h3>
                </router-link>
                
                <!-- Designer -->
                <p class="text-sm font-medium text-sage-600 mb-3 flex items-center">
                    <svg class="w-4 h-4 mr-1 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    by {{ product.designer }}
                </p>
                
                <!-- Features -->
                <div class="flex flex-wrap gap-2 mb-4">
                    <span v-if="product.features?.washable" class="text-xs bg-sage-100 text-sage-700 px-2 py-1 rounded-full font-medium">
                        Washable
                    </span>
                    <span v-if="product.features?.removable" class="text-xs bg-terracotta-100 text-terracotta-700 px-2 py-1 rounded-full font-medium">
                        Removable
                    </span>
                    <span v-if="product.features?.premium" class="text-xs bg-charcoal/10 text-charcoal px-2 py-1 rounded-full font-medium">
                        Premium
                    </span>
                </div>
                
                <!-- Dimensions & Specifications -->
                <div class="text-xs text-sage-500 mb-4 space-y-1">
                    <div class="flex justify-between">
                        <span>Roll Size:</span>
                        <span class="font-medium">{{ product.dimensions || '52cm × 10m' }}</span>
                    </div>
                    <div class="flex justify-between">
                        <span>Coverage:</span>
                        <span class="font-medium">{{ product.coverage || '5.2 m²' }}</span>
                    </div>
                </div>
                
                <!-- Price and Actions -->
                <div class="flex items-center justify-between pt-3 border-t border-sage-100">
                    <div class="flex flex-col">
                        <span class="text-2xl font-bold text-charcoal">${{ product.price }}</span>
                        <span class="text-xs text-sage-500 font-medium">per roll</span>
                        <span v-if="product.originalPrice" class="text-xs text-sage-400 line-through">
                            ${{ product.originalPrice }}
                        </span>
                    </div>
                    
                    <div class="flex items-center gap-2">
                        <!-- Sample Button -->
                        <button class="text-xs font-semibold text-sage-600 hover:text-sage-700 bg-sage-50 hover:bg-sage-100 px-3 py-2 rounded-full transition-colors duration-300 border border-sage-200">
                            Sample
                        </button>
                        
                        <!-- Add to Cart -->
                        <button @click="handleAddToCart" class="bg-gradient-to-r from-charcoal to-charcoal/90 text-white px-4 py-2 rounded-full font-semibold text-sm hover:from-charcoal/90 hover:to-charcoal transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path v-if="isInCart(product.id)" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                                <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            {{ isInCart(product.id) ? 'Added' : 'Add' }}
                        </button>
                    </div>
                </div>
            </div>
            
            <!-- Artistic Border Glow -->
            <div class="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-sage-200/50 transition-all duration-500 pointer-events-none"></div>
        </div>
        
        <!-- Floating Color Palette (appears on hover) -->
        <div class="absolute -bottom-2 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
            <div class="bg-white rounded-full shadow-xl border border-sage-100 px-3 py-2 flex items-center gap-2">
                <span class="text-xs font-medium text-sage-600">Colors:</span>
                <div class="flex gap-1">
                    <div v-for="color in (product.colors || ['#8B7355', '#D4B5A0', '#F5F5DC'])" 
                         :key="color" 
                         class="w-4 h-4 rounded-full border-2 border-white shadow-sm hover:scale-125 transition-transform cursor-pointer"
                         :style="{ backgroundColor: color }">
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { useCart } from '@/composables/useCart.js'

const props = defineProps({
    product: {
        type: Object,
        required: true,
        default: () => ({
            id: 1,
            name: 'Botanical Dreams',
            designer: 'Sarah Chen',
            price: 189,
            originalPrice: null,
            image: '',
            category: 'Floral',
            isNew: false,
            isBestseller: false,
            dimensions: '52cm × 10m',
            coverage: '5.2 m²',
            colors: ['#8B7355', '#D4B5A0', '#F5F5DC'],
            features: {
                washable: true,
                removable: true,
                premium: true
            }
        })
    }
})

const emit = defineEmits(['quickView'])

const { addToCart, isInCart } = useCart()

const handleAddToCart = () => {
    addToCart(props.product, 1)
}
</script>

<style scoped>
/* Custom animations for the artistic elements */
@keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-5px); }
}

.group:hover .corner-decoration {
    animation: float 2s ease-in-out infinite;
}

/* Gradient border animation */
@keyframes borderGlow {
    0%, 100% { 
        border-image: linear-gradient(45deg, transparent, rgba(142, 115, 85, 0.3), transparent) 1;
    }
    50% { 
        border-image: linear-gradient(45deg, transparent, rgba(206, 111, 78, 0.4), transparent) 1;
    }
}

.group:hover .artistic-border {
    animation: borderGlow 3s ease-in-out infinite;
}
</style>