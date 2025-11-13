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
  isloading: { type: Boolean, default: false },
})
</script>

<template>
  <section>
    <Card class="px-15 py-10 h-full">
      <template #header>
        <div class="flex flex-col justify-center items-center mt-5">
          <Skeleton v-if="!value" shape="circle" size="13rem" />
          <Avatar v-else :label="getInitials(value)" shape="circle" class="w-[13rem] h-[13rem] text-5xl flex items-center justify-center" />
        </div>
      </template>
      <template #content>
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
