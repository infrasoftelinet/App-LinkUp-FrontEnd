<template>
  <FormGroup label="Tipo de Campo: ">
    <AppSelect
      :options="fieldTypeOptions"
      v-model.number="state.fieldTypeId"
      :disabled="(applyLoyaltyIntegration && isFieldLoyalty(state)) || (field !== null && hasConnections)"
  /></FormGroup>
  <FormGroup label="Etiqueta del Campo: ">
    <AppInput name="name_field" v-model="state.label" @keypress.enter="add"
  /></FormGroup>
  <div
    class="mt-5 mb-5"
    v-if="getTypeText(state.fieldTypeId, fieldTypes) === FIELD_TYPES.SELECT"
  >
    <AppButton
      color="primary"
      outline
      size="sm"
      class="float-right mb-2"
      @click="addOption"
    >
      <Icon name="plus" :width="15" :height="15" /> Opción
    </AppButton>
    <table class="table table-sm mt-5">
      <thead class="table-dark">
        <tr>
          <th>Nº</th>
          <th>Opción</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="state.options.length == 0">
          <td colspan="3">No se ha agregado ninguna opción.!</td>
        </tr>
        <tr v-else v-for="(option, index) in state.options">
          <td>
            {{ index + 1 }}
          </td>
          <td>
            <AppInput v-model="option.text" />
          </td>
          <td>
            <AppButton
              color="danger"
              size="sm"
              @click="state.options.splice(index, 1)"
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
import { PropType, reactive, onMounted, computed } from "vue";

// components
import AppSelect from "../../../components/AppSelect.vue";
import AppInput from "../../../components/AppInput.vue";
import AppButton from "../../../components/AppButton.vue";
import Icon from "../../../components/Icon.vue";
import FormGroup from "../../../components/form/FormGroup.vue";

// types
import { FieldForm, FieldType } from "../../../types/fieldTypes";

// constants
import {
  FIELD_TYPES,
  FIELD_TYPES_OPTIONS,
} from "../../../constants/fieldTypes";

// utils
import notificationsUtils from "../../../utils/notificationsUtils";
import { getTypeText } from "../../../helpers/fieldTypes";
import { createSlugByText } from "../../../helpers/functions";
import { isFieldLoyalty } from "../../../helpers/loyaltyIntegration";

const emit = defineEmits(["add"]);

const props = defineProps({
  field: {
    type: Object as PropType<FieldForm | null>,
  },
  fieldTypes: {
    type: Object as PropType<FieldType[]>,
    required: true,
  },
  applyLoyaltyIntegration: {
    type: Boolean,
    default: false,
  },
  hasConnections: {
    type: Boolean,
    default: false,
  },
});

const fieldTypeOptions = computed(() => {
  return props.fieldTypes.map((f) => {
    const field = FIELD_TYPES_OPTIONS.find((type) => type.value == f.name);
    return {
      text: field?.text ?? "",
      value: f.id,
    };
  });
});

const state: FieldForm = reactive({
  fieldTypeId: 0,
  label: "",
  options: [],
  key: null,
});

const reset = () => {
  state.fieldTypeId = 0;
  state.label = "";
  state.options = [];
  state.key = "";
};

const addOption = () => {
  state.options.push({
    text: "",
  });
};

const add = () => {
  if (!state.fieldTypeId || state.fieldTypeId == 0) {
    return notificationsUtils.error("Debe seleccionar el tipo de campo.");
  }
  if (!state.label) {
    return notificationsUtils.error("Debe agregar la etiqueta del campo.");
  }
  if (getTypeText(state.fieldTypeId, props.fieldTypes) == FIELD_TYPES.SELECT) {
    if (state.options.length <= 0) {
      return notificationsUtils.error(
        "El campo de selección debe tener almenos una opción."
      );
    }
    const fieldVoid = state.options.filter((op) => op.text == "");
    if (fieldVoid.length > 0) {
      return notificationsUtils.error(
        "Debe completar el valor de todas las opciones del Campo de Selección."
      );
    }
  }
  if (!isFieldLoyalty(state)) {
    state.key = createSlugByText(state.label);
  }
  emit("add", state);
  reset();
};

defineExpose({
  add,
});

onMounted(() => {
  if (props.field) {
    state.fieldTypeId = props.field.fieldTypeId;
    state.label = props.field.label;
    state.options = props.field.options;
    state.key = props.field.key;
  }
});
</script>
