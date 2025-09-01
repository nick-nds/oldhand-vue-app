<template>
    <AppLayout>
        <div class="min-h-screen bg-gray-50 py-8">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <!-- Header -->
                <div class="mb-8">
                    <h1 class="text-2xl sm:text-3xl font-bold text-gray-900">Checkout</h1>
                    <div class="flex items-center mt-4 text-sm">
                        <router-link to="/cart" class="text-blue-600 hover:text-blue-700">Cart</router-link>
                        <svg class="w-4 h-4 mx-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                        </svg>
                        <span class="text-gray-900 font-medium">Checkout</span>
                    </div>
                </div>

                <form @submit.prevent="placeOrder" class="lg:grid lg:grid-cols-12 lg:gap-8">
                    <!-- Checkout Form -->
                    <div class="lg:col-span-8 space-y-6">
                        <!-- Contact Information -->
                        <div class="bg-white rounded-lg shadow-sm p-6">
                            <h2 class="text-lg font-semibold text-gray-900 mb-4">Contact Information</h2>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label for="email" class="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                    <input
                                        id="email"
                                        v-model="form.email"
                                        type="email"
                                        required
                                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Enter your email"
                                    >
                                </div>
                                <div>
                                    <label for="phone" class="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                                    <input
                                        id="phone"
                                        v-model="form.phone"
                                        type="tel"
                                        required
                                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Enter your phone"
                                    >
                                </div>
                            </div>
                        </div>

                        <!-- Shipping Address -->
                        <div class="bg-white rounded-lg shadow-sm p-6">
                            <h2 class="text-lg font-semibold text-gray-900 mb-4">Shipping Address</h2>
                            <div class="space-y-4">
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label for="firstName" class="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                                        <input
                                            id="firstName"
                                            v-model="form.firstName"
                                            type="text"
                                            required
                                            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        >
                                    </div>
                                    <div>
                                        <label for="lastName" class="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                                        <input
                                            id="lastName"
                                            v-model="form.lastName"
                                            type="text"
                                            required
                                            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        >
                                    </div>
                                </div>
                                <div>
                                    <label for="address" class="block text-sm font-medium text-gray-700 mb-2">Street Address</label>
                                    <input
                                        id="address"
                                        v-model="form.address"
                                        type="text"
                                        required
                                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="123 Main Street"
                                    >
                                </div>
                                <div>
                                    <label for="apartment" class="block text-sm font-medium text-gray-700 mb-2">Apartment, suite, etc. (optional)</label>
                                    <input
                                        id="apartment"
                                        v-model="form.apartment"
                                        type="text"
                                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Apartment 123"
                                    >
                                </div>
                                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    <div>
                                        <label for="city" class="block text-sm font-medium text-gray-700 mb-2">City</label>
                                        <input
                                            id="city"
                                            v-model="form.city"
                                            type="text"
                                            required
                                            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        >
                                    </div>
                                    <div>
                                        <label for="state" class="block text-sm font-medium text-gray-700 mb-2">State</label>
                                        <select
                                            id="state"
                                            v-model="form.state"
                                            required
                                            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        >
                                            <option value="">Select State</option>
                                            <option v-for="state in states" :key="state" :value="state">{{ state }}</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label for="zipCode" class="block text-sm font-medium text-gray-700 mb-2">ZIP Code</label>
                                        <input
                                            id="zipCode"
                                            v-model="form.zipCode"
                                            type="text"
                                            required
                                            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="12345"
                                        >
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Payment Information -->
                        <div class="bg-white rounded-lg shadow-sm p-6">
                            <h2 class="text-lg font-semibold text-gray-900 mb-4">Payment Information</h2>
                            
                            <!-- Payment Method Selection -->
                            <div class="mb-6">
                                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                    <label class="relative cursor-pointer">
                                        <input
                                            v-model="form.paymentMethod"
                                            type="radio"
                                            value="card"
                                            class="sr-only"
                                        >
                                        <div :class="[
                                            'border-2 rounded-lg p-4 text-center transition-colors',
                                            form.paymentMethod === 'card' 
                                                ? 'border-blue-500 bg-blue-50' 
                                                : 'border-gray-200 hover:border-gray-300'
                                        ]">
                                            <svg class="w-8 h-8 mx-auto mb-2 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                                            </svg>
                                            <span class="text-sm font-medium">Credit Card</span>
                                        </div>
                                    </label>
                                    <label class="relative cursor-pointer">
                                        <input
                                            v-model="form.paymentMethod"
                                            type="radio"
                                            value="paypal"
                                            class="sr-only"
                                        >
                                        <div :class="[
                                            'border-2 rounded-lg p-4 text-center transition-colors',
                                            form.paymentMethod === 'paypal' 
                                                ? 'border-blue-500 bg-blue-50' 
                                                : 'border-gray-200 hover:border-gray-300'
                                        ]">
                                            <svg class="w-8 h-8 mx-auto mb-2 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106zm14.146-14.42a3.35 3.35 0 0 0-.31-.02c-.38.009-.764.044-1.148.104-3.99.626-7.04 2.29-8.15 6.357-.24.88-.31 1.74-.24 2.57.05.59.2 1.16.44 1.67.18.38.42.73.71 1.04.89.94 2.18 1.4 3.85 1.4h2.19c.524 0 .968-.382 1.05-.9l1.12-7.106c.082-.518.526-.9 1.05-.9h.38c.144 0 .287-.006.43-.02 2.57-.26 4.24-1.25 4.95-3.94.32-1.21.24-2.25-.32-3.11-.45-.69-1.18-1.17-2.18-1.44z"/>
                                            </svg>
                                            <span class="text-sm font-medium">PayPal</span>
                                        </div>
                                    </label>
                                    <label class="relative cursor-pointer">
                                        <input
                                            v-model="form.paymentMethod"
                                            type="radio"
                                            value="apple"
                                            class="sr-only"
                                        >
                                        <div :class="[
                                            'border-2 rounded-lg p-4 text-center transition-colors',
                                            form.paymentMethod === 'apple' 
                                                ? 'border-blue-500 bg-blue-50' 
                                                : 'border-gray-200 hover:border-gray-300'
                                        ]">
                                            <svg class="w-8 h-8 mx-auto mb-2 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                                            </svg>
                                            <span class="text-sm font-medium">Apple Pay</span>
                                        </div>
                                    </label>
                                </div>
                            </div>

                            <!-- Credit Card Fields -->
                            <div v-if="form.paymentMethod === 'card'" class="space-y-4">
                                <div>
                                    <label for="cardNumber" class="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
                                    <input
                                        id="cardNumber"
                                        v-model="form.cardNumber"
                                        type="text"
                                        placeholder="1234 5678 9012 3456"
                                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        maxlength="19"
                                        @input="formatCardNumber"
                                    >
                                </div>
                                <div class="grid grid-cols-2 gap-4">
                                    <div>
                                        <label for="expiryDate" class="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                                        <input
                                            id="expiryDate"
                                            v-model="form.expiryDate"
                                            type="text"
                                            placeholder="MM/YY"
                                            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            maxlength="5"
                                            @input="formatExpiryDate"
                                        >
                                    </div>
                                    <div>
                                        <label for="cvv" class="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                                        <input
                                            id="cvv"
                                            v-model="form.cvv"
                                            type="text"
                                            placeholder="123"
                                            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            maxlength="4"
                                        >
                                    </div>
                                </div>
                                <div>
                                    <label for="cardName" class="block text-sm font-medium text-gray-700 mb-2">Name on Card</label>
                                    <input
                                        id="cardName"
                                        v-model="form.cardName"
                                        type="text"
                                        placeholder="John Doe"
                                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    >
                                </div>
                            </div>

                            <!-- Other Payment Methods -->
                            <div v-else-if="form.paymentMethod === 'paypal'" class="text-center py-8">
                                <p class="text-gray-600 mb-4">You will be redirected to PayPal to complete your payment.</p>
                            </div>
                            
                            <div v-else-if="form.paymentMethod === 'apple'" class="text-center py-8">
                                <p class="text-gray-600 mb-4">Use Touch ID or Face ID to pay with Apple Pay.</p>
                            </div>
                        </div>
                    </div>

                    <!-- Order Summary -->
                    <div class="lg:col-span-4 mt-8 lg:mt-0">
                        <div class="bg-white rounded-lg shadow-sm p-6 sticky top-4">
                            <h2 class="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
                            
                            <!-- Order Items -->
                            <div class="space-y-3 mb-4 max-h-64 overflow-y-auto">
                                <div v-for="item in orderItems" :key="item.id" class="flex items-center space-x-3">
                                    <img :src="item.image" :alt="item.name" class="w-12 h-12 object-cover rounded">
                                    <div class="flex-1 min-w-0">
                                        <p class="text-sm font-medium text-gray-900 truncate">{{ item.name }}</p>
                                        <p class="text-sm text-gray-500">Qty: {{ item.quantity }}</p>
                                    </div>
                                    <span class="text-sm font-medium text-gray-900">${{ (item.price * item.quantity).toFixed(2) }}</span>
                                </div>
                            </div>
                            
                            <div class="space-y-3 border-t border-gray-200 pt-4">
                                <div class="flex justify-between text-sm">
                                    <span class="text-gray-600">Subtotal</span>
                                    <span class="font-medium">${{ subtotal.toFixed(2) }}</span>
                                </div>
                                <div class="flex justify-between text-sm">
                                    <span class="text-gray-600">Shipping</span>
                                    <span class="font-medium">{{ subtotal >= 100 ? 'Free' : '$9.99' }}</span>
                                </div>
                                <div class="flex justify-between text-sm">
                                    <span class="text-gray-600">Tax</span>
                                    <span class="font-medium">${{ tax.toFixed(2) }}</span>
                                </div>
                                <div class="border-t border-gray-200 pt-3">
                                    <div class="flex justify-between">
                                        <span class="text-lg font-semibold text-gray-900">Total</span>
                                        <span class="text-lg font-semibold text-gray-900">${{ total.toFixed(2) }}</span>
                                    </div>
                                </div>
                            </div>

                            <button
                                type="submit"
                                :disabled="processing"
                                class="w-full mt-6 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50"
                            >
                                {{ processing ? 'Processing...' : `Place Order - $${total.toFixed(2)}` }}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    </AppLayout>
</template>

<script setup>
import { computed, ref, reactive } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import { useCart } from '@/composables/useCart.js'
import { useRouter } from 'vue-router'

const router = useRouter()
const processing = ref(false)
const { cartItems, clearCart } = useCart()

// Use cart items as order items
const orderItems = computed(() => cartItems.value)

const form = reactive({
    // Contact
    email: '',
    phone: '',
    // Shipping
    firstName: '',
    lastName: '',
    address: '',
    apartment: '',
    city: '',
    state: '',
    zipCode: '',
    // Payment
    paymentMethod: 'card',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: ''
})

const states = [
    'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
    'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
    'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
    'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
    'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
]

const subtotal = computed(() => orderItems.value.reduce((total, item) => total + (item.price * item.quantity), 0))
const tax = computed(() => subtotal.value * 0.08)
const shippingCost = computed(() => subtotal.value >= 100 ? 0 : 9.99)
const total = computed(() => subtotal.value + tax.value + shippingCost.value)

const formatCardNumber = (event) => {
    const value = event.target.value.replace(/\s/g, '').replace(/[^0-9]/gi, '')
    const formattedValue = value.match(/.{1,4}/g)?.join(' ') || value
    form.cardNumber = formattedValue
}

const formatExpiryDate = (event) => {
    const value = event.target.value.replace(/\D/g, '')
    const formattedValue = value.replace(/(\d{2})(\d)/, '$1/$2')
    form.expiryDate = formattedValue
}

const placeOrder = () => {
    processing.value = true
    
    // Simulate order processing
    setTimeout(() => {
        processing.value = false
        
        // Store order details for thank you page
        const orderDetails = {
            orderNumber: 'WS' + Date.now().toString().slice(-8) + Math.floor(Math.random() * 100),
            orderTotal: total.value.toFixed(2),
            paymentMethod: form.paymentMethod,
            orderItems: orderItems.value
        }
        
        // Store in sessionStorage to pass to thank you page
        sessionStorage.setItem('orderDetails', JSON.stringify(orderDetails))
        
        // Clear cart using composable
        clearCart()
        
        // Redirect to thank you page using Vue Router
        router.push('/order-complete')
    }, 2000)
}
</script>