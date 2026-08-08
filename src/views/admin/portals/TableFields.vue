<template>
  <table class="table table-sm mt-3">
    <thead class="table-dark">
      <tr>
        <th>Tipo</th>
        <th>Etiqueta</th>
        <th></th>
      </tr>
    </thead>
    <tbody>
      <tr v-if="fields.length == 0">
        <td colspan="3">
          No se ha agregado ningún campo.
        </td>
      </tr>
      <tr v-for="(field, index) in fields" v-else>
        <td>{{ FIELD_TYPES_OPTIONS.find(f => f.value == getTypeText(field.fieldTypeId, fieldTypes))?.text }}</td>
        <td>{{ field.label }}</td>
        <td>
          <AppButton color="warning" size="sm" @click="$emit('edit-item', index)" class="mr-1">
            <Icon name="edit" :width="15" :height="15" />
          </AppButton>
          <AppButton color="danger" size="sm" @click="$emit('delete-item', index)" v-if="!(applyLoyaltyIntegration && isFieldLoyalty(field)) && !hasConnections">
            <Icon name="trash" :width="15" :height="15" />
          </AppButton>
        </td>
      </tr>
    </tbody>
  </table>
</template>
<script lang="ts" setup>
// vue
import { PropType } from 'vue';

// types
import { FieldForm, FieldType } from '../../../types/fieldTypes';
import AppButton from '../../../components/AppButton.vue';
import Icon from '../../../components/Icon.vue';

// constants
import { FIELD_TYPES_OPTIONS } from "../../../constants/fieldTypes";

// helpers
import { getTypeText } from '../../../helpers/fieldTypes'
import { isFieldLoyalty } from "../../../helpers/loyaltyIntegration";

defineEmits(['delete-item', 'edit-item'])

defineProps({
  fields: {
    type: Array as PropType<FieldForm[]>,
    required: true
  },
  fieldTypes: {
    type: Object as PropType<FieldType[]>,
    required: true
  },
  applyLoyaltyIntegration: {
    type: Boolean,
    default: false
  },
  hasConnections: {
    type: Boolean,
    default: false
  }
})
</script>