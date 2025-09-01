import { ref, computed } from 'vue'

const user = ref(null)
const isAuthenticated = computed(() => !!user.value)

export function useAuth() {
    const login = async (credentials) => {
        try {
            // Simulate API call delay
            await new Promise(resolve => setTimeout(resolve, 1000))
            
            // For demonstration, create a mock user
            const mockUser = {
                id: 1,
                name: 'John Doe',
                email: credentials.email || `user@example.com`,
                phone: credentials.phone || null,
                avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent('John Doe')}&color=7C2D12&background=F3E8FF`
            }
            
            user.value = mockUser
            
            // Store in localStorage for persistence
            localStorage.setItem('auth_user', JSON.stringify(mockUser))
            
            return mockUser
        } catch (error) {
            throw new Error('Login failed. Please check your credentials.')
        }
    }

    const register = async (userData) => {
        try {
            // Simulate API call delay
            await new Promise(resolve => setTimeout(resolve, 1500))
            
            // For demonstration, create a mock user
            const mockUser = {
                id: Date.now(), // Simple ID generation for demo
                name: userData.name,
                email: userData.email || null,
                phone: userData.phone || null,
                avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name)}&color=7C2D12&background=F3E8FF`
            }
            
            user.value = mockUser
            
            // Store in localStorage for persistence
            localStorage.setItem('auth_user', JSON.stringify(mockUser))
            
            return mockUser
        } catch (error) {
            throw new Error('Registration failed. Please try again.')
        }
    }

    const logout = () => {
        user.value = null
        localStorage.removeItem('auth_user')
    }

    const initializeAuth = () => {
        const storedUser = localStorage.getItem('auth_user')
        if (storedUser) {
            try {
                user.value = JSON.parse(storedUser)
            } catch (error) {
                console.error('Error parsing stored user:', error)
                localStorage.removeItem('auth_user')
            }
        }
    }

    const updateProfile = async (profileData) => {
        try {
            // Simulate API call delay
            await new Promise(resolve => setTimeout(resolve, 800))
            
            if (user.value) {
                const updatedUser = {
                    ...user.value,
                    ...profileData,
                    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(profileData.name || user.value.name)}&color=7C2D12&background=F3E8FF`
                }
                
                user.value = updatedUser
                localStorage.setItem('auth_user', JSON.stringify(updatedUser))
                
                return updatedUser
            }
            
            throw new Error('No user logged in')
        } catch (error) {
            throw new Error('Profile update failed. Please try again.')
        }
    }

    return {
        user: computed(() => user.value),
        isAuthenticated,
        login,
        register,
        logout,
        initializeAuth,
        updateProfile
    }
}