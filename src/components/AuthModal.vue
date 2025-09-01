<template>
    <div v-if="show" class="fixed inset-0 z-50 flex items-center justify-center p-4" @click="closeModal">
        <div class="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
        <div class="relative bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto" @click.stop>
            <!-- Header -->
            <div class="flex items-center justify-between p-6 border-b">
                <h2 class="text-xl font-semibold text-gray-900">
                    {{ isLogin ? 'Sign In' : 'Create Account' }}
                </h2>
                <button @click="closeModal" class="text-gray-400 hover:text-gray-600">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            <!-- Content -->
            <div class="p-6">
                <form @submit.prevent="handleSubmit">
                    <!-- Name field (only for register) -->
                    <div v-if="!isLogin" class="mb-4">
                        <label for="name" class="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                        <input
                            id="name"
                            v-model="form.name"
                            type="text"
                            required
                            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent"
                            placeholder="Enter your full name"
                        >
                        <div v-if="errors.name" class="text-red-500 text-sm mt-1">{{ errors.name }}</div>
                    </div>

                    <!-- Login Method Toggle -->
                    <div class="mb-4">
                        <div class="flex rounded-lg border border-gray-300 overflow-hidden">
                            <button
                                type="button"
                                @click="loginMethod = 'email'"
                                :class="[
                                    'flex-1 px-4 py-2 text-sm font-medium transition-colors',
                                    loginMethod === 'email' 
                                        ? 'bg-sage-600 text-white' 
                                        : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                                ]"
                            >
                                Email
                            </button>
                            <button
                                type="button"
                                @click="loginMethod = 'phone'"
                                :class="[
                                    'flex-1 px-4 py-2 text-sm font-medium transition-colors',
                                    loginMethod === 'phone' 
                                        ? 'bg-sage-600 text-white' 
                                        : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                                ]"
                            >
                                Phone
                            </button>
                        </div>
                    </div>

                    <!-- Email field -->
                    <div v-if="loginMethod === 'email'" class="mb-4">
                        <label for="email" class="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input
                            id="email"
                            v-model="form.email"
                            type="email"
                            required
                            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent"
                            placeholder="Enter your email"
                        >
                        <div v-if="errors.email" class="text-red-500 text-sm mt-1">{{ errors.email }}</div>
                    </div>

                    <!-- Phone field -->
                    <div v-if="loginMethod === 'phone'" class="mb-4">
                        <label for="phone" class="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                        <div class="flex">
                            <select
                                v-model="form.countryCode"
                                class="px-3 py-2 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent bg-gray-50 text-sm"
                            >
                                <option v-for="country in countryCodes" :key="country.code" :value="country.code">
                                    {{ country.flag }} {{ country.code }}
                                </option>
                            </select>
                            <input
                                id="phone"
                                v-model="form.phone"
                                type="tel"
                                required
                                class="flex-1 px-3 py-2 border-t border-r border-b border-gray-300 rounded-r-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent"
                                placeholder="Enter phone number"
                            >
                        </div>
                        <div v-if="errors.phone" class="text-red-500 text-sm mt-1">{{ errors.phone }}</div>
                    </div>

                    <!-- Password field -->
                    <div class="mb-4">
                        <label for="password" class="block text-sm font-medium text-gray-700 mb-2">Password</label>
                        <input
                            id="password"
                            v-model="form.password"
                            type="password"
                            required
                            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent"
                            placeholder="Enter your password"
                        >
                        <div v-if="errors.password" class="text-red-500 text-sm mt-1">{{ errors.password }}</div>
                    </div>

                    <!-- Confirm Password field (only for register) -->
                    <div v-if="!isLogin" class="mb-4">
                        <label for="password_confirmation" class="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
                        <input
                            id="password_confirmation"
                            v-model="form.password_confirmation"
                            type="password"
                            required
                            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent"
                            placeholder="Confirm your password"
                        >
                        <div v-if="errors.password_confirmation" class="text-red-500 text-sm mt-1">{{ errors.password_confirmation }}</div>
                    </div>

                    <!-- Remember me (only for login) -->
                    <div v-if="isLogin" class="flex items-center justify-between mb-6">
                        <label class="flex items-center">
                            <input v-model="form.remember" type="checkbox" class="rounded border-gray-300 text-sage-600 shadow-sm focus:ring-sage-500">
                            <span class="ml-2 text-sm text-gray-600">Remember me</span>
                        </label>
                        <button type="button" class="text-sm text-sage-600 hover:text-sage-700">
                            Forgot password?
                        </button>
                    </div>

                    <!-- Submit button -->
                    <button
                        type="submit"
                        :disabled="processing"
                        class="w-full bg-sage-600 text-white py-2 px-4 rounded-lg hover:bg-sage-700 focus:ring-2 focus:ring-sage-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        {{ processing ? 'Please wait...' : (isLogin ? 'Sign In' : 'Create Account') }}
                    </button>
                </form>

                <!-- Switch between login/register -->
                <div class="mt-6 text-center">
                    <span class="text-gray-600">
                        {{ isLogin ? "Don't have an account?" : "Already have an account?" }}
                    </span>
                    <button
                        @click="toggleMode"
                        class="ml-1 text-sage-600 hover:text-sage-700 font-medium"
                    >
                        {{ isLogin ? 'Sign up' : 'Sign in' }}
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, watch } from 'vue'
import { useAuth } from '@/composables/useAuth'

const props = defineProps({
    show: {
        type: Boolean,
        default: false
    },
    mode: {
        type: String,
        default: 'login'
    }
})

const emit = defineEmits(['close'])

const { login, register } = useAuth()

const isLogin = ref(props.mode === 'login')
const processing = ref(false)
const errors = ref({})
const loginMethod = ref('email')

const form = reactive({
    name: '',
    email: '',
    phone: '',
    countryCode: '+1',
    password: '',
    password_confirmation: '',
    remember: false
})

const countryCodes = [
    { code: '+1', flag: '🇺🇸', name: 'United States' },
    { code: '+44', flag: '🇬🇧', name: 'United Kingdom' },
    { code: '+91', flag: '🇮🇳', name: 'India' },
    { code: '+86', flag: '🇨🇳', name: 'China' },
    { code: '+49', flag: '🇩🇪', name: 'Germany' },
    { code: '+33', flag: '🇫🇷', name: 'France' },
    { code: '+81', flag: '🇯🇵', name: 'Japan' },
    { code: '+82', flag: '🇰🇷', name: 'South Korea' },
    { code: '+55', flag: '🇧🇷', name: 'Brazil' },
    { code: '+61', flag: '🇦🇺', name: 'Australia' },
    { code: '+7', flag: '🇷🇺', name: 'Russia' },
    { code: '+34', flag: '🇪🇸', name: 'Spain' },
    { code: '+39', flag: '🇮🇹', name: 'Italy' },
    { code: '+31', flag: '🇳🇱', name: 'Netherlands' },
    { code: '+46', flag: '🇸🇪', name: 'Sweden' },
    { code: '+47', flag: '🇳🇴', name: 'Norway' },
    { code: '+45', flag: '🇩🇰', name: 'Denmark' },
    { code: '+41', flag: '🇨🇭', name: 'Switzerland' },
    { code: '+43', flag: '🇦🇹', name: 'Austria' },
    { code: '+32', flag: '🇧🇪', name: 'Belgium' }
]

watch(() => props.show, (newValue) => {
    if (newValue) {
        resetForm()
        errors.value = {}
    }
})

watch(() => props.mode, (newValue) => {
    isLogin.value = newValue === 'login'
    resetForm()
    errors.value = {}
})

const resetForm = () => {
    form.name = ''
    form.email = ''
    form.phone = ''
    form.countryCode = '+1'
    form.password = ''
    form.password_confirmation = ''
    form.remember = false
    loginMethod.value = 'email'
}

const toggleMode = () => {
    isLogin.value = !isLogin.value
    resetForm()
    errors.value = {}
}

const closeModal = () => {
    emit('close')
}

const handleSubmit = async () => {
    processing.value = true
    errors.value = {}

    // Basic validation
    if (loginMethod.value === 'email' && !form.email) {
        errors.value.email = 'Email is required'
        processing.value = false
        return
    }
    
    if (loginMethod.value === 'phone') {
        if (!form.phone) {
            errors.value.phone = 'Phone number is required'
            processing.value = false
            return
        }
        // Basic phone validation (digits only)
        if (!/^\d{6,15}$/.test(form.phone.replace(/\s+/g, ''))) {
            errors.value.phone = 'Please enter a valid phone number'
            processing.value = false
            return
        }
    }

    if (!form.password) {
        errors.value.password = 'Password is required'
        processing.value = false
        return
    }

    if (!isLogin.value) {
        if (!form.name) {
            errors.value.name = 'Name is required'
            processing.value = false
            return
        }
        if (form.password !== form.password_confirmation) {
            errors.value.password_confirmation = 'Passwords do not match'
            processing.value = false
            return
        }
    }

    try {
        const identifier = loginMethod.value === 'email' ? form.email : `${form.countryCode}${form.phone}`
        
        if (isLogin.value) {
            await login({
                [loginMethod.value]: identifier,
                password: form.password,
                remember: form.remember
            })
        } else {
            await register({
                name: form.name,
                [loginMethod.value]: identifier,
                password: form.password,
                password_confirmation: form.password_confirmation
            })
        }
        
        closeModal()
    } catch (error) {
        if (error.errors) {
            errors.value = error.errors
        } else {
            errors.value = { general: error.message || 'An error occurred' }
        }
    } finally {
        processing.value = false
    }
}
</script>