<script setup>
// VARIABLES GLOBALES
// COMPONENTES PRIMEVUE
import Tag from 'primevue/tag'
import { Avatar } from 'primevue'
import Skeleton from 'primevue/skeleton'
// COMPONENTES
// COMPOSABLES
import { getInitials } from '@/composable/use_initials'

const props = defineProps({
  value: { type: Object },
})
</script>

<template>
  <section>
    <Card class="bg-[#FAFAFA]">
      <template #header> </template>
      <template #content>
        <div class="flex flex-col justify-center items-center mt-4 mb-4 h-full">
          <Skeleton v-if="!value" shape="circle" size="4rem" />
          <Avatar v-else :label="getInitials(value)" shape="circle" class="w-30 h-30 text-2xl flex items-center justify-center" style="background-color: #ece9fc; color: #2a1261" />
        </div>
        <div v-if="!value" class="grid grid-cols-1">
          <Skeleton height="1rem" class="mb-2"></Skeleton>
        </div>

        <div v-else class="grid grid-cols-1">
          <div class="flex flex-col items-center">
            <Tag severity="secondary"
              >ID:
              {{ value.usuario_id }}
            </Tag>
          </div>
        </div>
      </template>
    </Card>
  </section>
</template>
