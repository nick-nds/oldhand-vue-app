<template>
    <div class="group cursor-pointer" @click="handleClick">
        <div class="relative overflow-hidden rounded-lg">
            <img 
                :src="collection.image" 
                :alt="collection.name" 
                class="w-full h-64 object-cover group-hover:scale-110 transition duration-300"
            >
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div class="absolute bottom-0 left-0 right-0 p-6">
                <div class="backdrop-blur-sm bg-black/30 rounded-lg p-4 -m-2">
                    <h3 class="text-2xl font-bold text-white mb-2">{{ collection.name }}</h3>
                    <p class="text-gray-200">
                        <span v-if="collection.count">{{ collection.count }} designs</span>
                        <span v-else-if="collection.description">{{ collection.description }}</span>
                    </p>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
    collection: {
        type: Object,
        required: true
    },
    linkType: {
        type: String,
        default: 'collection' // 'collection' or 'category'
    }
})

const emit = defineEmits(['click'])
const router = useRouter()

const handleClick = () => {
    if (props.linkType === 'collection' && props.collection.slug) {
        router.push(`/collections/${props.collection.slug}`)
    } else if (props.linkType === 'category' && props.collection.slug) {
        router.push(`/collections/${props.collection.slug}`)
    } else {
        // Emit click event for custom handling
        emit('click', props.collection)
    }
}
</script>