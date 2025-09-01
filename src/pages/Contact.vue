<template>
    <AppLayout>
        <div class="py-12">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center">
                    <h1 class="text-3xl font-bold text-gray-900 mb-8">Contact Us</h1>
                    <div class="max-w-3xl mx-auto">
                        <p class="text-lg text-gray-600 mb-8">
                            Have questions about our wallpapers or need help with your order? 
                            We'd love to hear from you.
                        </p>
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div class="text-center">
                                <h3 class="text-lg font-semibold mb-2">Email</h3>
                                <p class="text-gray-600">hello@wallpaperstore.com</p>
                            </div>
                            <div class="text-center">
                                <h3 class="text-lg font-semibold mb-2">Phone</h3>
                                <p class="text-gray-600">+1 (555) 123-4567</p>
                            </div>
                            <div class="text-center">
                                <h3 class="text-lg font-semibold mb-2">Hours</h3>
                                <p class="text-gray-600">Mon-Fri 9AM-6PM</p>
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
</script>