import { computed } from 'vue'
// import { useAxios } from '@vueuse/integrations/useAxios'
import { instance } from '../composable/axios_instance'

export function executeAxios(url, config = {}) {
  const { data, error, isLoading, isFinished, execute, abort } = useAxios(url, { method: 'GET', ...config }, instance)

  const message = computed(() => data.value?.message ?? data.value ?? null)
  return { data, message, error, isLoading, isFinished, execute, abort }
}
