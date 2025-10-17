<template>
  <a-modal v-model:open="dialogVisible" :title="diaLogData.title" :width="diaLogData.width">
    <div class="dialog-content">
      <slot></slot>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <a-button plain @click="dialogVisible = false">{{ diaLogData.buttons[0] }}</a-button>
        <a-button type="primary" @click="onDialogConfirm">{{ diaLogData.buttons[1] }}</a-button>
      </div>
    </template>
  </a-modal>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

defineProps({
  diaLogData: {
    type: Object,
    default: () => ({})
  }
})
const dialogVisible = defineModel()
const emit = defineEmits(['submit'])

const onDialogConfirm = () => {
  emit('submit')
}
</script>

<style lang="scss" scoped>
// .dialog-content {
//   padding: 0 48px;
// }
</style>
