<template>
    <AppLayout>
        <div class="py-12">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 class="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>
                
                <div v-if="cartItems.length === 0" class="text-center py-12">
                    <div class="mb-4">
                        <svg class="mx-auto h-24 w-24 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                    </div>
                    <h2 class="text-xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
                    <p class="text-gray-600 mb-6">Add some beautiful wallpapers to get started!</p>
                    <router-link to="/products" class="bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition">
                        Shop Wallpapers
                    </router-link>
                </div>

                <div v-else>
                    <div class="bg-white rounded-lg shadow overflow-hidden">
                        <div class="px-6 py-4 border-b border-gray-200">
                            <h2 class="text-lg font-medium text-gray-900">Items in your cart</h2>
                        </div>
                        <ul class="divide-y divide-gray-200">
                            <li v-for="item in cartItems" :key="item.id" class="px-6 py-4">
                                <div class="flex items-center">
                                    <div class="flex-shrink-0 w-20 h-20">
                                        <img :src="item.image" :alt="item.name" class="w-full h-full object-cover rounded-lg">
                                    </div>
                                    <div class="ml-6 flex-1">
                                        <div class="flex items-start justify-between">
                                            <div>
                                                <h3 class="text-lg font-medium text-gray-900">{{ item.name }}</h3>
                                                <p class="text-sm text-gray-500">by {{ item.designer }}</p>
                                                <p class="text-sm text-gray-500">{{ item.dimensions }}</p>
                                            </div>
                                            <div class="ml-4 text-right">
                                                <p class="text-lg font-bold text-gray-900">${{ item.price }}</p>
                                                <div class="flex items-center mt-2">
                                                    <button @click="updateQuantity(item.id, item.quantity - 1)" class="text-gray-400 hover:text-gray-600">
                                                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4" />
                                                        </svg>
                                                    </button>
                                                    <span class="mx-3 text-gray-900 font-medium">{{ item.quantity }}</span>
                                                    <button @click="updateQuantity(item.id, item.quantity + 1)" class="text-gray-400 hover:text-gray-600">
                                                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                                        </svg>
                                                    </button>
                                                </div>
                                                <button @click="removeFromCart(item.id)" class="text-red-600 hover:text-red-700 text-sm mt-2">
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </li>
                        </ul>
                        <div class="px-6 py-4 border-t border-gray-200 bg-gray-50">
                            <div class="flex items-center justify-between">
                                <div class="text-lg font-medium text-gray-900">
                                    Total: ${{ cartTotal.toFixed(2) }}
                                </div>
                                <div class="flex gap-4">
                                    <button @click="clearCart" class="text-gray-600 hover:text-gray-700 px-4 py-2 border border-gray-300 rounded-lg">
                                        Clear Cart
                                    </button>
                                    <router-link to="/checkout" class="bg-primary-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-primary-700 transition">
                                        Checkout
                                    </router-link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </AppLayout>
</template>

<script setup>
import AppLayout from '@/layouts/AppLayout.vue'
import { useCart } from '@/composables/useCart.js'

const { cartItems, cartTotal, removeFromCart, updateQuantity, clearCart } = useCart()
</script>