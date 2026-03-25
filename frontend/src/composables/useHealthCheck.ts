import { ref, onMounted } from 'vue'

interface HealthResponse {
  success: boolean
  message: string
}

export function useHealthCheck() {
  const status = ref<'idle' | 'loading' | 'success' | 'error'>('idle')
  const message = ref('')
  const errorMessage = ref('')

  async function loadHealth() {
    status.value = 'loading'
    errorMessage.value = ''

    try {
      const response = await fetch('/api/health')

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }

      const data: HealthResponse = await response.json()
      message.value = data.message
      status.value = 'success'
    } catch (error) {
      status.value = 'error'
      errorMessage.value =
        error instanceof Error ? error.message : 'Došlo je do greške'
    }
  }

  onMounted(loadHealth)

  return {
    status,
    message,
    errorMessage,
    loadHealth,
  }
}