<template>
  <AppForm hide-button-submit :on-submit="save" :validation="$v" ref="form">
    <div class="col-span-12 p-3">
      <div class="grid grid-cols-12">
        <div class="col-span-6 p-1">
          <FormGroup
            label="Nombre"
            required
            :error="$v.name.$error ? String($v.name.$errors[0].$message) : ''"
          >
            <AppInput
              type="text"
              name="name_client"
              required
              :error="$v.name.$error"
              v-model="$v.name.$model"
            />
          </FormGroup>
        </div>
        <div class="col-span-6 p-1">
          <FormGroup
            label="Código Interno"
            required
            :error="$v.code.$error ? String($v.code.$errors[0].$message) : ''"
          >
            <AppInput
              type="text"
              name="code_client"
              required
              :error="$v.code.$error"
              v-model="$v.code.$model"
            />
          </FormGroup>
        </div>
        <div class="col-span-6 p-1">
          <FormGroup
            label="Razón Social"
            required
            :error="
              $v.fiscalName.$error
                ? String($v.fiscalName.$errors[0].$message)
                : ''
            "
          >
            <AppInput
              type="text"
              name="fiscal_name_client"
              required
              :error="$v.fiscalName.$error"
              v-model="$v.fiscalName.$model"
            />
          </FormGroup>
        </div>
        <div class="col-span-6 p-1">
          <FormGroup
            label="RIF"
            required
            :error="
              $v.fiscalCode.$error
                ? String($v.fiscalCode.$errors[0].$message)
                : $v.fiscalNumber.$error
                ? String($v.fiscalNumber.$errors[0].$message)
                : ''
            "
          >
            <div>
              <AppSelect
                :options="FISCAL_TYPES"
                :error="$v.fiscalCode.$error || $v.fiscalNumber.$error"
                v-model="$v.fiscalCode.$model"
                class="w-1/3"
              />
              <AppInput
                :error="$v.fiscalCode.$error || $v.fiscalNumber.$error"
                v-model="$v.fiscalNumber.$model"
                type="number"
                class="w-2/3"
              />
            </div>
          </FormGroup>
        </div>
        <div class="col-span-6 p-1">
          <FormGroup
            label="Integración"
            required
            :error="
              $v.integrationCustomer.$error
                ? String($v.integrationCustomer.$errors[0].$message)
                : ''
            "
          >
            <AppSelect
              :options="integrationCustomerOptions"
              name="integration_customer"
              :error="$v.integrationCustomer.$error"
              v-model="$v.integrationCustomer.$model"
              :disabled="loadingIntegrationCustomers"
              @change="$v.integrationBaseUrl.$model = ''"
            />
          </FormGroup>
        </div>
        <div class="col-span-6 p-1" v-if="$v.integrationCustomer.$model > 0">
          <FormGroup
            label="Base Url de la integración"
            required
            :error="
              $v.integrationBaseUrl.$error
                ? String($v.integrationBaseUrl.$errors[0].$message)
                : ''
            "
          >
            <AppInput
              type="text"
              name="integration_base_url"
              :required="$v.integrationCustomer.$model > 0"
              :error="$v.integrationBaseUrl.$error"
              v-model="$v.integrationBaseUrl.$model"
            />
          </FormGroup>
        </div>
        <div class="col-span-6 p-1" v-if="$v.integrationCustomer.$model > 0">
          <FormGroup
            label="API Key"
            required
            :error="
              $v.integrationApiKey.$error
                ? String($v.integrationApiKey.$errors[0].$message)
                : ''
            "
          >
            <AppInput
              type="text"
              name="integration_api_key"
              :required="$v.integrationCustomer.$model > 0"
              :error="$v.integrationApiKey.$error"
              v-model="$v.integrationApiKey.$model"
            />
          </FormGroup>
        </div>
        <div class="col-span-12 p-1">
          <AppCheckbox v-model="companyFormState.useLinkPage" />
          Link Pages
        </div>
      </div>
    </div>
  </AppForm>
</template>
<script lang="ts" setup>
// vue
import { PropType, Ref, ref, onMounted, watch, computed } from "vue";

// components
import AppForm from "../../../components/AppForm.vue";
import FormGroup from "../../../components/form/FormGroup.vue";
import AppInput from "../../../components/AppInput.vue";
import AppSelect from "../../../components/AppSelect.vue";
import AppCheckbox from "../../../components/AppCheckbox.vue";

// services
import CompanyServices from "../../../services/companyServices";

// types
import { Company, CompanyRequest } from "../../../types/companyTypes";

// hooks
import companyFormValidation from "../../../validations/companies/companyFormValidations";
import useIntegrationCustomers from "../../../hooks/useIntegrationCustomers";

// constants
import { FISCAL_TYPES } from "../../../constants/company";
import notificationsUtils from "../../../utils/notificationsUtils";

const emit = defineEmits(["saving", "save-success"]);

const props = defineProps({
  company: {
    type: Object as PropType<Company | null>,
  },
  actionForm: {
    type: String as PropType<"create" | "edit">,
    required: true,
  },
});

const { $v, companyFormState, resetCompanyForm } = companyFormValidation();
const form: Ref<any> = ref(null);
const saving = ref(false);
const { loadingIntegrationCustomers, getIntegrationsCustomers, integrationsCustomers } = useIntegrationCustomers()
getIntegrationsCustomers()

const integrationCustomerOptions = computed(() => {
  const items = [
    {
      text: "Ninguno",
      value: 0,
    },
  ]
  return items.concat(integrationsCustomers.value.map(item => {
    return {
      text: item.name,
      value: item.id,
    }
  }))
})

const setCompany = () => {
  if (props.company) {
    companyFormState.code = props.company.code;
    companyFormState.name = props.company.name;
    companyFormState.fiscalName = props.company.fiscalName;
    companyFormState.useLinkPage = props.company.useLinkPage;
    companyFormState.integrationApiKey = props.company.integrationApiKey;
    companyFormState.integrationBaseUrl = props.company.integrationBaseUrl;
    companyFormState.integrationCustomer = props.company.integrationCustomer;
    companyFormState.privacyPolicy = props.company.privacyPolicy;
    const fiscalId = props.company.fiscalId;
    const fiscalIdArr = fiscalId.split("-");
    if (fiscalIdArr.length > 0) {
      companyFormState.fiscalCode = `${fiscalIdArr[0]}-`.toUpperCase();
      companyFormState.fiscalNumber = Number(fiscalIdArr[1]) ?? 0;
    }
  }
};

const submit = () => {
  form.value.handleSubmit();
};
const save = () => {
  saving.value = true;
  const body: CompanyRequest = {
    code: companyFormState.code,
    fiscalId: `${companyFormState.fiscalCode}${companyFormState.fiscalNumber}`,
    fiscalName: companyFormState.fiscalName,
    isActive: companyFormState.isActive,
    maxWifiHotspotQuantity: companyFormState.maxWifiHotspotQuantity,
    name: companyFormState.name,
    privacyPolicy: companyFormState.privacyPolicy,
    useLinkPage: companyFormState.useLinkPage,
    integrationBaseUrl: companyFormState.integrationBaseUrl,
    integrationCustomer: companyFormState.integrationCustomer,
    integrationApiKey: companyFormState.integrationApiKey,

  };
  if (props.actionForm == "edit") {
    body.id = props.company?.id;
  }
  const request =
    props.actionForm == "create"
      ? CompanyServices.create(body)
      : CompanyServices.update(body);
  request
    .then(() => {
      resetCompanyForm();
      notificationsUtils.success();
      saving.value = false;
      emit("save-success");
    })
    .catch((error) => {
      saving.value = false;
      notificationsUtils.error(error?.response?.data?.error ?? "Error");
    });
};

onMounted(() => {
  if (!props.company) {
    resetCompanyForm();
  } else {
    setCompany();
  }
});

watch(saving, () => {
  emit("saving", saving.value);
});

defineExpose({
  submit,
});
</script>
