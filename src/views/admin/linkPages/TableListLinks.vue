<template>
  <div class="w-full overflow-x-auto">
    <table class="table table-sm mt-3">
      <thead class="table-dark">
        <tr>
          <th class="whitespace-nowrap">Url</th>
          <th class="whitespace-nowrap">Boton color</th>
          <th class="whitespace-nowrap">Texto Botton</th>
          <th class="whitespace-nowrap">Color Texto</th>
          <th class="whitespace-nowrap">Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(link, index) in links" :key="index">
          <td>
            <AppInput v-model="link.url" type="text" class="w-28" />
          </td>
          <td>
            <AppInput v-model="link.buttonColor" type="color" class="w-10"/>
          </td>
          <td>
            <AppInput v-model="link.text" type="text" class="w-28" />
          </td>
          <td>
            <AppInput v-model="link.textColor" type="color" class="w-10" />
          </td>
          <td class="whitespace-nowrap">
            <AppButton
              color="info"
              outline
              class="text-xs h-6 mx-1"
              @click="duplicateLink(index)"
              title="Copiar"
            >
              <Icon name="file-text" :width="15" :height="15" />
            </AppButton>
            <AppButton
              color="danger"
              outline
              class="text-xs h-6 mx-1"
              @click="deleteLink(index)"
              title="Eliminar"
            >
              <Icon name="trash" :width="15" :height="15" />
            </AppButton>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
<script lang="ts" setup>
// vue
import { PropType } from "vue";

// components
import AppInput from "../../../components/AppInput.vue";
import Icon from "../../../components/Icon.vue";
import AppButton from "../../../components/AppButton.vue";

// types
import { LinkPageDetail } from "../../../types/linkPage";

const emit = defineEmits(['delete-link', 'duplicate-link'])

defineProps({
  links: {
    type: Array as PropType<LinkPageDetail[]>,
    required: true,
  },
});

const duplicateLink = (index: number) => {
  emit('duplicate-link', index)
};

const deleteLink = (index: number) => {
  emit('delete-link', index)
};
</script>
