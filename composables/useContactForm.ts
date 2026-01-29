export const useContactForm = () => {
    const loading = ref(false)
    const error = ref<string | null>(null)
    const success = ref(false)

    const submitForm = async (formData: any) => {
        loading.value = true
        error.value = null
        success.value = false

        try {
            // Simulator delay
            await new Promise(resolve => setTimeout(resolve, 1500))

            // Send to API (mock)
            console.log('Form Submitted:', formData)

            success.value = true
        } catch (e) {
            error.value = 'Failed to send message'
        } finally {
            loading.value = false
        }
    }

    return {
        loading,
        error,
        success,
        submitForm
    }
}
