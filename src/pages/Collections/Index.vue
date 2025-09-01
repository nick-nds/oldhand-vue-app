<template>
    <AppLayout>
        <div class="min-h-screen bg-gray-50">
            <!-- Hero Section -->
            <div class="bg-white border-b">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                    <div class="text-center">
                        <h1 class="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                            Curated Collections
                        </h1>
                        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
                            Thoughtfully assembled by our architect to inspire your next transformation. Each collection tells a unique story.
                        </p>
                    </div>
                </div>
            </div>

            <!-- Featured Collection -->
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
                <div class="relative bg-gradient-to-r from-sage-600 to-sage-700 rounded-2xl overflow-hidden shadow-xl">
                    <div class="absolute inset-0 opacity-20">
                        <img 
                            src="https://images.unsplash.com/photo-1615874959474-d609969a20ed?ixlib=rb-4.0.3" 
                            alt="Featured collection background" 
                            class="w-full h-full object-cover"
                        >
                    </div>
                    <div class="relative p-8 sm:p-12 lg:p-16">
                        <div class="max-w-xl">
                            <span class="inline-block px-3 py-1 bg-white/20 backdrop-blur text-white text-sm font-medium rounded-full mb-4">
                                Featured Collection
                            </span>
                            <h2 class="text-3xl sm:text-4xl font-bold text-white mb-4">
                                The Serenity Series
                            </h2>
                            <p class="text-sage-50 text-lg mb-6">
                                Find your calm with nature-inspired patterns that bring the tranquility of the outdoors into your personal sanctuary.
                            </p>
                            <router-link to="/collections/serenity-series" class="inline-flex items-center bg-white text-sage-700 px-6 py-3 rounded-lg font-semibold hover:bg-sage-50 transition">
                                Explore Collection
                                <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </router-link>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Collections Grid -->
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
                <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
                    <CollectionCard 
                        v-for="collection in mainCollections" 
                        :key="collection.id" 
                        :collection="collection" 
                        link-type="collection"
                    />
                </div>

                <!-- Seasonal Collections -->
                <div class="mt-12 sm:mt-16">
                    <h2 class="text-2xl font-bold text-gray-900 mb-8">Seasonal Collections</h2>
                    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <CollectionCard 
                            v-for="collection in seasonalCollections" 
                            :key="collection.id" 
                            :collection="collection" 
                            link-type="collection"
                        />
                    </div>
                </div>

                <!-- Architect's Pick -->
                <div class="mt-12 sm:mt-16 bg-gradient-to-r from-gray-50 to-white rounded-2xl p-8 sm:p-12">
                    <div class="flex flex-col lg:flex-row items-center gap-8">
                        <div class="lg:flex-1">
                            <span class="inline-block px-3 py-1 bg-sage-100 text-sage-700 text-sm font-medium rounded-full mb-4">
                                Architect's Pick
                            </span>
                            <h2 class="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                                The Transformation Collection
                            </h2>
                            <p class="text-gray-600 mb-6">
                                "These are the wallpapers I recommend most to my clients. Each one has proven its ability to completely transform a space while maintaining timeless appeal. From my 15 years of experience, these patterns work beautifully in real homes."
                            </p>
                            <p class="text-sm font-semibold text-gray-900 mb-4">- Alexandra Chen, Founder & Lead Architect</p>
                            <router-link to="/collections/architects-pick" class="inline-flex items-center text-sage-600 hover:text-sage-700 font-semibold">
                                View Collection
                                <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </router-link>
                        </div>
                        <div class="lg:w-1/3">
                            <div class="grid grid-cols-2 gap-2">
                                <img src="https://images.unsplash.com/photo-1615874959474-d609969a20ed?ixlib=rb-4.0.3" alt="Pick 1" class="rounded-lg">
                                <img src="https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?ixlib=rb-4.0.3" alt="Pick 2" class="rounded-lg mt-4">
                                <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3" alt="Pick 3" class="rounded-lg">
                                <img src="https://images.unsplash.com/photo-1509664158680-07c5032b51e5?ixlib=rb-4.0.3" alt="Pick 4" class="rounded-lg mt-4">
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </AppLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import CollectionCard from '@/components/CollectionCard.vue'
import { mockCollections } from '@/services/mockData.js'

const collections = ref([])

// Main collections data
const mainCollections = [
    {
        id: 1,
        name: 'Modern Minimalist',
        slug: 'modern-minimalist',
        count: 12,
        image: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?ixlib=rb-4.0.3'
    },
    {
        id: 2,
        name: 'Botanical Paradise',
        slug: 'botanical-paradise',
        count: 18,
        image: 'https://images.unsplash.com/photo-1509664158680-07c5032b51e5?ixlib=rb-4.0.3'
    },
    {
        id: 3,
        name: 'Vintage Revival',
        slug: 'vintage-revival',
        count: 15,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3'
    },
    {
        id: 4,
        name: 'Geometric Dreams',
        slug: 'geometric-dreams',
        count: 20,
        image: 'https://images.unsplash.com/photo-1604076913837-52ab5629fba9?ixlib=rb-4.0.3'
    },
    {
        id: 5,
        name: 'Coastal Living',
        slug: 'coastal-living',
        count: 10,
        image: 'https://images.unsplash.com/photo-1533044309907-0fa3413da946?ixlib=rb-4.0.3'
    },
    {
        id: 6,
        name: 'Kids Wonderland',
        slug: 'kids-wonderland',
        count: 8,
        image: 'https://images.unsplash.com/photo-1615874959474-d609969a20ed?ixlib=rb-4.0.3'
    }
]

// Seasonal collections data
const seasonalCollections = [
    {
        id: 7,
        name: 'Spring Bloom',
        slug: 'spring-bloom',
        description: 'Fresh pastels and florals',
        image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?ixlib=rb-4.0.3'
    },
    {
        id: 8,
        name: 'Summer Vibes',
        slug: 'summer-vibes',
        description: 'Bright and energetic patterns',
        image: 'https://images.unsplash.com/photo-1495195129352-aeb325a55b65?ixlib=rb-4.0.3'
    },
    {
        id: 9,
        name: 'Autumn Warmth',
        slug: 'autumn-warmth',
        description: 'Rich, cozy earth tones',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3'
    },
    {
        id: 10,
        name: 'Winter Elegance',
        slug: 'winter-elegance',
        description: 'Sophisticated cool palettes',
        image: 'https://images.unsplash.com/photo-1481277542470-605612bd2d61?ixlib=rb-4.0.3'
    }
]

onMounted(() => {
    // Convert mockCollections object to array
    collections.value = Object.values(mockCollections)
})
</script>