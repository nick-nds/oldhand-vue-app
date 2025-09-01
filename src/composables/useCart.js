import { ref, computed } from 'vue'

// Global cart state
const cartItems = ref([])

// Load cart from localStorage on app start
const loadCart = () => {
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
        try {
            cartItems.value = JSON.parse(savedCart)
        } catch (e) {
            console.error('Error parsing cart from localStorage:', e)
            cartItems.value = []
        }
    }
}

// Save cart to localStorage
const saveCart = () => {
    localStorage.setItem('cart', JSON.stringify(cartItems.value))
}

export const useCart = () => {
    // Computed properties
    const cartCount = computed(() => {
        return cartItems.value.reduce((total, item) => total + item.quantity, 0)
    })

    const cartTotal = computed(() => {
        return cartItems.value.reduce((total, item) => total + (item.price * item.quantity), 0)
    })

    // Methods
    const addToCart = (product, quantity = 1) => {
        const existingItem = cartItems.value.find(item => item.id === product.id)
        
        if (existingItem) {
            existingItem.quantity += quantity
        } else {
            cartItems.value.push({
                id: product.id,
                name: product.name,
                designer: product.designer,
                price: product.price,
                quantity: quantity,
                image: product.image,
                dimensions: product.dimensions || '52cm × 10m'
            })
        }
        
        saveCart()
    }

    const removeFromCart = (productId) => {
        const index = cartItems.value.findIndex(item => item.id === productId)
        if (index > -1) {
            cartItems.value.splice(index, 1)
            saveCart()
        }
    }

    const updateQuantity = (productId, quantity) => {
        const item = cartItems.value.find(item => item.id === productId)
        if (item && quantity > 0) {
            item.quantity = quantity
            saveCart()
        } else if (item && quantity <= 0) {
            removeFromCart(productId)
        }
    }

    const clearCart = () => {
        cartItems.value = []
        saveCart()
    }

    const isInCart = (productId) => {
        return cartItems.value.some(item => item.id === productId)
    }

    const getCartItem = (productId) => {
        return cartItems.value.find(item => item.id === productId)
    }

    // Initialize cart from localStorage
    if (typeof window !== 'undefined' && cartItems.value.length === 0) {
        loadCart()
    }

    return {
        cartItems: computed(() => cartItems.value),
        cartCount,
        cartTotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isInCart,
        getCartItem,
        loadCart,
        saveCart
    }
}