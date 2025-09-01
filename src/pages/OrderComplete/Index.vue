<template>
    <AppLayout>
        <div class="min-h-screen bg-gray-50 py-8">
            <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <!-- Success Icon and Header -->
                <div class="text-center mb-8">
                    <div class="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 mb-6">
                        <svg class="h-10 w-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                    </div>
                    <h1 class="text-3xl font-bold text-gray-900 mb-2">Thank You!</h1>
                    <p class="text-lg text-gray-600">Your order has been successfully placed.</p>
                </div>

                <!-- Order Details Card -->
                <div class="bg-white rounded-lg shadow-sm overflow-hidden mb-8">
                    <div class="px-6 py-4 bg-gray-50 border-b border-gray-200">
                        <h2 class="text-lg font-semibold text-gray-900">Order Details</h2>
                    </div>
                    <div class="p-6">
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <h3 class="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">Order Number</h3>
                                <p class="text-lg font-semibold text-gray-900">#{{ orderDetails.orderNumber }}</p>
                            </div>
                            <div>
                                <h3 class="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">Order Date</h3>
                                <p class="text-lg font-semibold text-gray-900">{{ formatDate(new Date()) }}</p>
                            </div>
                            <div>
                                <h3 class="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">Payment Method</h3>
                                <p class="text-lg font-semibold text-gray-900 capitalize">{{ orderDetails.paymentMethod }}</p>
                            </div>
                            <div>
                                <h3 class="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">Total Amount</h3>
                                <p class="text-lg font-semibold text-gray-900">${{ orderDetails.orderTotal }}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- What's Next Section -->
                <div class="bg-white rounded-lg shadow-sm overflow-hidden mb-8">
                    <div class="px-6 py-4 bg-gray-50 border-b border-gray-200">
                        <h2 class="text-lg font-semibold text-gray-900">What's Next?</h2>
                    </div>
                    <div class="p-6">
                        <div class="space-y-4">
                            <div class="flex items-start">
                                <div class="flex-shrink-0">
                                    <div class="flex items-center justify-center h-8 w-8 rounded-full bg-blue-100 text-blue-600 text-sm font-medium">
                                        1
                                    </div>
                                </div>
                                <div class="ml-3">
                                    <h3 class="text-sm font-medium text-gray-900">Order Confirmation</h3>
                                    <p class="text-sm text-gray-500">You'll receive an email confirmation shortly with your order details.</p>
                                </div>
                            </div>
                            
                            <div class="flex items-start">
                                <div class="flex-shrink-0">
                                    <div class="flex items-center justify-center h-8 w-8 rounded-full bg-blue-100 text-blue-600 text-sm font-medium">
                                        2
                                    </div>
                                </div>
                                <div class="ml-3">
                                    <h3 class="text-sm font-medium text-gray-900">Processing</h3>
                                    <p class="text-sm text-gray-500">We'll start processing your wallpaper order within 1-2 business days.</p>
                                </div>
                            </div>
                            
                            <div class="flex items-start">
                                <div class="flex-shrink-0">
                                    <div class="flex items-center justify-center h-8 w-8 rounded-full bg-blue-100 text-blue-600 text-sm font-medium">
                                        3
                                    </div>
                                </div>
                                <div class="ml-3">
                                    <h3 class="text-sm font-medium text-gray-900">Shipping</h3>
                                    <p class="text-sm text-gray-500">Your order will be shipped within 3-5 business days. You'll receive tracking information via email.</p>
                                </div>
                            </div>
                            
                            <div class="flex items-start">
                                <div class="flex-shrink-0">
                                    <div class="flex items-center justify-center h-8 w-8 rounded-full bg-blue-100 text-blue-600 text-sm font-medium">
                                        4
                                    </div>
                                </div>
                                <div class="ml-3">
                                    <h3 class="text-sm font-medium text-gray-900">Delivery</h3>
                                    <p class="text-sm text-gray-500">Estimated delivery: 7-10 business days from order date.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Contact Information -->
                <div class="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
                    <div class="flex">
                        <div class="flex-shrink-0">
                            <svg class="h-5 w-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                        </div>
                        <div class="ml-3">
                            <h3 class="text-sm font-medium text-blue-800">Questions about your order?</h3>
                            <div class="mt-2 text-sm text-blue-700">
                                <p>Contact our customer support team:</p>
                                <p class="mt-1">
                                    <strong>Email:</strong> support@wallpaperstore.com<br>
                                    <strong>Phone:</strong> 1-800-WALLPAPER<br>
                                    <strong>Hours:</strong> Mon-Fri 9AM-6PM EST
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Action Buttons -->
                <div class="flex flex-col sm:flex-row gap-4 justify-center">
                    <router-link 
                        to="/" 
                        class="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors text-center"
                    >
                        Continue Shopping
                    </router-link>
                    <router-link 
                        to="/products" 
                        class="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors text-center"
                    >
                        Browse Products
                    </router-link>
                </div>

                <!-- Order Summary (if items provided) -->
                <div v-if="orderDetails.orderItems && orderDetails.orderItems.length > 0" class="mt-8 bg-white rounded-lg shadow-sm overflow-hidden">
                    <div class="px-6 py-4 bg-gray-50 border-b border-gray-200">
                        <h2 class="text-lg font-semibold text-gray-900">Order Summary</h2>
                    </div>
                    <div class="p-6">
                        <div class="space-y-4">
                            <div v-for="item in orderDetails.orderItems" :key="item.id" class="flex items-center space-x-4">
                                <img :src="item.image" :alt="item.name" class="w-16 h-16 object-cover rounded-lg">
                                <div class="flex-1">
                                    <h3 class="font-medium text-gray-900">{{ item.name }}</h3>
                                    <p class="text-sm text-gray-500">by {{ item.designer }}</p>
                                    <p class="text-sm text-gray-500">Qty: {{ item.quantity }}</p>
                                </div>
                                <div class="text-right">
                                    <p class="font-medium text-gray-900">${{ (item.price * item.quantity).toFixed(2) }}</p>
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
import { computed, onMounted, ref } from 'vue'

// Generate default order number
function generateOrderNumber() {
    return 'WS' + Date.now().toString().slice(-8) + Math.floor(Math.random() * 100)
}

const props = defineProps({
    orderNumber: {
        type: String,
        default: ''
    },
    orderTotal: {
        type: [String, Number],
        default: '0.00'
    },
    paymentMethod: {
        type: String,
        default: 'credit card'
    },
    orderItems: {
        type: Array,
        default: () => []
    }
})

// Reactive order details that can be updated from sessionStorage
const orderDetails = ref({
    orderNumber: props.orderNumber || generateOrderNumber(),
    orderTotal: props.orderTotal,
    paymentMethod: props.paymentMethod,
    orderItems: props.orderItems
})

function formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(date)
}

// Load order details and clear cart data when thank you page loads
onMounted(() => {
    // Load order details from sessionStorage if available
    const savedOrderDetails = sessionStorage.getItem('orderDetails')
    if (savedOrderDetails) {
        try {
            const parsedDetails = JSON.parse(savedOrderDetails)
            orderDetails.value = {
                ...orderDetails.value,
                ...parsedDetails
            }
            // Clear the session storage after loading
            sessionStorage.removeItem('orderDetails')
        } catch (error) {
            console.error('Error parsing order details:', error)
        }
    }
    
    // Clear localStorage cart to prevent stale data
    localStorage.removeItem('cart')
})
</script>