<template>
  <div class="box col-span-6 p-5 mt-1 form-portal-captive">
    <AppForm
      :validation="$v"
      :on-submit="save"
      text-button-submit="Guardar Portal"
      :loading="saving"
      hideButtonSubmit
    >
      <form-wizard
        step-size="xs"
        color="#3e3f3d"
        next-button-text="Siguiente"
        back-button-text="Regresar"
        finish-button-text="Guardar"
      >
        <!-- tab captive portal -->
        <tab-content
          title="Portal cautivo"
          icon="fa fa-desktop"
          :before-change="handleValidateTabCaptivePortalSection"
        >
          <FormGroup
            label="Cliente"
            required
            :error="
              $v.companyId.$error
                ? String($v.companyId.$errors[0].$message)
                : ''
            "
            v-if="userLogged?.role?.id == userRoles.ADMIN_ROL.id"
          >
            <AppSelect
              :options="companiesOptions"
              v-model="$v.companyId.$model"
              :error="$v.companyId.$error"
              required
              @change="handleChangeCompany"
            />
          </FormGroup>
          <FormGroup
            label="Nombre del portal"
            required
            :error="$v.name.$error ? String($v.name.$errors[0].$message) : ''"
          >
            <AppInput
              v-model="$v.name.$model"
              :error="$v.name.$error"
              required
            />
          </FormGroup>
          <FormGroup label="Tipo de Fondo" required>
            <div>
              <AppInput
                v-model="portalFormState.backrgoundType"
                required
                type="radio"
                name="backrgoundType"
                :value="BACKGROUND_TYPES.COLOR"
                @click="$v.backgroundImage.$model = null"
              />
              Color
              <AppInput
                v-model="portalFormState.backrgoundType"
                required
                type="radio"
                name="backrgoundType"
                class="ml-5"
                :value="BACKGROUND_TYPES.IMAGE"
                @click="$v.backgroundColor.$model = '#ffffff'"
              />
              Imagen
            </div>
          </FormGroup>
          <FormGroup
            label="Imagen de Fondo"
            required
            :error="
              $v.backgroundImage.$error
                ? String($v.backgroundImage.$errors[0].$message)
                : ''
            "
            v-if="portalFormState.backrgoundType == BACKGROUND_TYPES.IMAGE"
          >
            <AppInputFile
              accept="image/*"
              v-model="$v.backgroundImage.$model"
              :error="$v.backgroundImage.$error"
              base64
              @change="$v.backgroundColor.$model = '#ffffff'"
            />
          </FormGroup>
          <FormGroup
            label="Color de Fondo"
            required
            :error="
              $v.backgroundColor.$error
                ? String($v.backgroundColor.$errors[0].$message)
                : ''
            "
            v-if="portalFormState.backrgoundType == BACKGROUND_TYPES.COLOR"
          >
            <AppInput
              v-model="$v.backgroundColor.$model"
              :error="$v.backgroundColor.$error"
              required
              type="color"
              @change="$v.backgroundImage.$model = null"
            />
          </FormGroup>
          <FormGroup
            label="Logo"
            required
            :error="$v.logo.$error ? String($v.logo.$errors[0].$message) : ''"
          >
            <AppInputFile
              accept="image/*"
              v-model="$v.logo.$model"
              :error="$v.logo.$error"
              @change="handleLogo"
              base64
            />
          </FormGroup>
          <FormGroup
            label="Tamaño del logo"
            required
            :error="
              $v.logoSize.$error ? String($v.logoSize.$errors[0].$message) : ''
            "
          >
            <AppInput
              type="range"
              v-model="$v.logoSize.$model"
              :error="$v.logoSize.$error"
            />
          </FormGroup>
          <FormGroup
            label="Fuente de texto"
            required
            :error="
              $v.fontType.$error ? String($v.fontType.$errors[0].$message) : ''
            "
          >
            <AppSelect
              :options="FONT_TYPE_OPTIONS"
              v-model="$v.fontType.$model"
              :error="$v.fontType.$error"
              required
            />
          </FormGroup>
          <FormGroup
            label="Color de fuente de texto"
            required
            :error="
              $v.textColor.$error
                ? String($v.textColor.$errors[0].$message)
                : ''
            "
          >
            <AppInput
              type="color"
              v-model="$v.textColor.$model"
              :error="$v.textColor.$error"
            />
          </FormGroup>
          <FormGroup
            label="Texto de Bienvenida"
            required
            :error="
              $v.welcomeMessage.$error
                ? String($v.welcomeMessage.$errors[0].$message)
                : ''
            "
          >
            <AppInput
              v-model="$v.welcomeMessage.$model"
              :error="$v.welcomeMessage.$error"
              required
            />
          </FormGroup>
          <FormGroup
            label="Texto del botón"
            required
            :error="
              $v.buttonText.$error
                ? String($v.buttonText.$errors[0].$message)
                : ''
            "
          >
            <AppInput
              v-model="$v.buttonText.$model"
              :error="$v.buttonText.$error"
              required
            />
          </FormGroup>
          <div class="grid grid-cols-12">
            <div class="col-span-12 lg:col-span-6">
              <FormGroup label="Color del Boton" required>
                <AppInput type="color" v-model="portalFormState.buttonColor" />
              </FormGroup>
            </div>
            <div class="col-span-12 lg:col-span-6">
              <FormGroup label="Color texto del Boton" required>
                <AppInput
                  type="color"
                  v-model="portalFormState.buttonTextColor"
                />
              </FormGroup>
            </div>
          </div>
          <FormGroup
            label="URL Redirección"
            required
            :error="$v.url.$error ? String($v.url.$errors[0].$message) : ''"
          >
            <AppInput
              type="url"
              v-model="$v.url.$model"
              :error="$v.url.$error"
              required
              :disabled="
                portalFormState.useLinkPage || !portalFormState.companyId
              "
            />
          </FormGroup>
          <FormGroup
            label="Tiempo de conexión"
            required
            :error="
              $v.maxSessionTime.$error
                ? String($v.maxSessionTime.$errors[0].$message)
                : ''
            "
          >
            <div class="flex flex-row gap-3 mt-2">
              <div class="flex flex-col">
                <span class="mt-1 ml-5 font-bold">Minutos</span>
                <AppInput
                  v-model="minutes"
                  :error="$v.maxSessionTime.$error"
                  required
                  type="number"
                  class="w-24"
                  min="0"
                />
              </div>
              <div class="flex flex-col text-center">
                <span class="mt-1 font-bold">Segundos</span>
                <AppInput
                  v-model="seconds"
                  :error="$v.maxSessionTime.$error"
                  required
                  type="number"
                  class="w-24"
                  min="0"
                />
              </div>
            </div>
          </FormGroup>
          <FormGroup label="Tiempo de reconexión" required>
            <AppSelect
              :options="RECONNECTION_OPTIONS"
              v-model="reconnectionOptionSelected"
              :error="$v.fontType.$error"
              required
              @change="
                () =>
                  reconnectionOptionSelected == 1
                    ? ($v.macConnectionsLimitHours.$model = 0)
                    : ($v.macConnectionsLimitHours.$model = 1)
              "
            />
          </FormGroup>

          <FormGroup
            label="Horas"
            required
            :error="
              $v.macConnectionsLimitHours.$error
                ? String($v.macConnectionsLimitHours.$errors[0].$message)
                : ''
            "
            v-if="reconnectionOptionSelected == 2"
          >
            <AppInput
              type="number"
              min="1"
              v-model="$v.macConnectionsLimitHours.$model"
              :error="$v.macConnectionsLimitHours.$error"
              required
            />
          </FormGroup>
        </tab-content>
        <!-- end tab captive portal -->

        <!-- tab form captive portal -->
        <tab-content
          title="Formulario"
          icon="fa fa-list"
          :before-change="handleValidateTabFormSection"
        >
          <div class="grid grid-cols-12" v-if="useLoyaltyIntegration">
            <div class="col-span-12">
              <AppCheckbox
                v-model="applyLoyaltyInCaptivePortal"
                @change="handleChangeApplyLoyalty"
                class="my-2"
              />
              <label class="font-medium"> Integrar el portal con loyalty</label>
            </div>
          </div>
          <div class="grid grid-cols-12">
            <div class="col-span-12">
              <AppButton
                color="primary"
                outline
                class="text-xs h-6 float-right"
                @click="
                  showModalFields = true;
                  fieldEdit = null;
                  indexFieldEdit = null;
                "
                :disabled="applyLoyaltyInCaptivePortal"
              >
                <Icon name="plus" :width="15" :height="15" /> Agregar Campo (F2)
              </AppButton>
            </div>
          </div>
          <div>
            <TableFields
              :fields="portalFormState.fields"
              :field-types="fieldTypes"
              :apply-loyalty-integration="applyLoyaltyInCaptivePortal"
              :has-connections="hasConnections"
              @delete-item="deleteField"
              @edit-item="editField"
            />
          </div>
          <div class="col-span-12 mt-3" v-if="$v.fields.$error">
            <Alert color="danger">
              <Icon
                name="x-circle"
                :width="50"
                :height="50"
                class-icon="mr-2"
              />
              Debe agregar al menos un campo al formulario del portal.
            </Alert>
          </div>
        </tab-content>
        <!-- end tab form captive portal -->

        <!-- tab pop-up -->
        <tab-content
          title="Ventanas emergentes"
          icon="fa fa-bell"
          :before-change="handleValidateTabPopupSection"
        >
          <FormGroup
            label="Color de Fondo del Pop-Up"
            class="mt-5"
            required
            :error="
              $v.popUpBackgroundColor.$error
                ? String($v.popUpBackgroundColor.$errors[0].$message)
                : ''
            "
          >
            <AppInput
              v-model="$v.popUpBackgroundColor.$model"
              :error="$v.popUpBackgroundColor.$error"
              required
              type="color"
            />
          </FormGroup>
          <FormGroup
            label="Título para Pop-Up de conexión exitosa"
            required
            :error="
              $v.successTextTitle.$error
                ? String($v.successTextTitle.$errors[0].$message)
                : ''
            "
          >
            <template #append-label>
              <AppButton
                class="m-3"
                size="sm"
                @click="showSuccessPopUp"
                color="warning"
              >
                <Icon name="eye" :width="13" :height="13" class-icon="mr-1" />
                Ver Pop-up
              </AppButton>
            </template>
            <AppInput
              v-model="$v.successTextTitle.$model"
              :error="$v.successTextTitle.$error"
              required
            />
          </FormGroup>
          <FormGroup
            label="Descripción para Pop-Up de conexión exitosa"
            required
            :error="
              $v.successTextDescription.$error
                ? String($v.successTextDescription.$errors[0].$message)
                : ''
            "
          >
            <template #append-label>
              (Puede utilizar la variable %m para agregar el tiempo en minutos)
            </template>
            <ckeditor
              :editor="editor"
              v-model="$v.successTextDescription.$model"
              :config="configEditor"
            />
          </FormGroup>
          <FormGroup
            label="Texto para boton en Pop-Up de conexión exitosa"
            required
            :error="
              $v.successTextButton.$error
                ? String($v.successTextButton.$errors[0].$message)
                : ''
            "
          >
            <AppInput
              v-model="$v.successTextButton.$model"
              :error="$v.successTextButton.$error"
              required
            />
          </FormGroup>
          <FormGroup
            label="Frecuencia de presentación de formulario"
            required
            v-if="!applyLoyaltyInCaptivePortal"
          >
            <AppSelect
              :options="PRESENTATION_FREQUENCY_OPTIONS"
              v-model="portalFormState.presentationFrequencyForm"
              required
            />
          </FormGroup>
          <FormGroup
            label="Mensaje de bienvenida para usuarios recurrentes."
            required
            :error="
              $v.alertWelcomeText.$error
                ? String($v.alertWelcomeText.$errors[0].$message)
                : ''
            "
            v-if="Number(portalFormState.presentationFrequencyForm) > 0"
          >
            <template #append-label>
              <AppButton
                class="m-3"
                size="sm"
                @click="showWelcomePopUp"
                color="warning"
              >
                <Icon name="eye" :width="13" :height="13" class-icon="mr-1" />
                Ver Pop-up
              </AppButton>
              <br />
              Puede utilizar la variable %m para agregar el tiempo en minutos
            </template>
            <ckeditor
              :editor="editor"
              v-model="$v.alertWelcomeText.$model"
              :config="configEditor"
            />
          </FormGroup>
          <FormGroup
            label="Mensage para Pop-Up de reconexión"
            required
            :error="
              $v.alertReconnectionText.$error
                ? String($v.alertReconnectionText.$errors[0].$message)
                : ''
            "
            v-if="reconnectionOptionSelected == 2"
          >
            <template #append-label>
              <AppButton
                class="m-3"
                size="sm"
                @click="showAlertReconnectionPopUp"
                color="warning"
              >
                <Icon name="eye" :width="13" :height="13" class-icon="mr-1" />
                Ver Pop-up
              </AppButton>
              <p>
                (Puede utilizar la variable %m para agregar el tiempo que falta
                para la reconexión)
              </p>
            </template>
            <ckeditor
              :editor="editor"
              v-model="$v.alertReconnectionText.$model"
              :config="configEditor"
            />
          </FormGroup>
        </tab-content>
        <!-- end tab pop-up -->

        <!-- tab access points -->
        <tab-content title="Puntos de acceso" icon="fa fa-wifi">
          <div class="grid grid-cols-12">
            <div class="col-span-12">
              <label class="font-bold mt-3"
                >Seleccionar puntos de accesos por localidad:</label
              >
            </div>
            <div class="col-span-12 mt-3">
              <div
                class="alert alert-secondary show flex items-center mb-2"
                role="alert"
                v-if="locationsGrouped.length == 0"
              >
                <Icon name="alert-circle" class-icon="mr-2" />
                {{
                  portalFormState.companyId && portalFormState.companyId > 0
                    ? "No se han encontrados localidades registradas."
                    : "Seleccione un cliente para ver las localidades."
                }}
              </div>
              <div
                id="locations-accordion"
                class="accordion accordion-boxed"
                v-else
              >
                <div
                  class="accordion-item"
                  v-if="Object.keys(filtersByLocality).length > 0"
                  v-for="(locality, index) in locationsGrouped"
                >
                  <div
                    :id="`locations-accordion-${locality.locality.id}`"
                    class="accordion-header"
                  >
                    <button
                      class="accordion-button text-success flex items-center"
                      type="button"
                    >
                      <AppCheckbox
                        :id="`locations-checkbox-${locality.locality.id}`"
                        :name="`locations-checkbox-${locality.locality.id}`"
                        @change="
                          (value) =>
                            handleSelectAllLocalityClick(value, locality)
                        "
                        :title="`Seleccionar todos los puntos de acceso de ${locality.locality.name}`"
                        :disabled="locality.accessPoints.length == 0"
                      />
                      <a
                        href="javascript:void(0)"
                        class="ml-3"
                        data-tw-toggle="collapse"
                        :data-tw-target="`#locations-accordion-${locality.locality.id}`"
                        aria-expanded="true"
                        :aria-controls="`#locations-accordion-${locality.locality.id}`"
                        >{{ locality.locality.name }}</a
                      >
                    </button>
                  </div>
                  <div
                    :id="`locations-accordion-collapse-${locality.locality.id}`"
                    :class="`accordion-collapse collapse ${
                      index == 0 ? 'show' : 'fade'
                    }`"
                    :aria-labelledby="`#locations-accordion-${locality.locality.id}`"
                    data-tw-parent="#locations-accordion"
                  >
                    <div
                      class="accordion-body text-slate-600 dark:text-slate-500 leading-relaxed"
                    >
                      <div
                        class="table-responsive"
                        v-if="locality.accessPoints.length > 0"
                      >
                        <table class="table table-accesspoints">
                          <thead>
                            <tr>
                              <th></th>
                              <th>
                                <AppInput
                                  :name="`filter-accesspoint-name-locality-${locality.locality.id}`"
                                  placeholder="Filtrar por nombre"
                                  v-model="
                                    filtersByLocality[locality.locality.id].name
                                  "
                                  @keypress.enter.prevent="() => {}"
                                />
                              </th>
                              <th>
                                <AppInput
                                  :name="`filter-accesspoint-mac-locality-${locality.locality.id}`"
                                  placeholder="Filtrar por Mac Address"
                                  v-model="
                                    filtersByLocality[locality.locality.id]
                                      .macAddress
                                  "
                                  @keypress.enter.prevent="() => {}"
                                />
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr
                              v-for="accessPoint in locality.accessPoints"
                              v-show="
                                (filtersByLocality[locality.locality.id].name ==
                                  '' &&
                                  filtersByLocality[locality.locality.id]
                                    .macAddress == '') ||
                                (filtersByLocality[locality.locality.id].name !=
                                  '' &&
                                  accessPoint.name
                                    .toLocaleLowerCase()
                                    .includes(
                                      filtersByLocality[
                                        locality.locality.id
                                      ].name.toLocaleLowerCase()
                                    )) ||
                                (filtersByLocality[locality.locality.id]
                                  .macAddress != '' &&
                                  accessPoint.macAddress
                                    .toLocaleLowerCase()
                                    .includes(
                                      filtersByLocality[
                                        locality.locality.id
                                      ].macAddress.toLocaleLowerCase()
                                    ))
                              "
                            >
                              <td>
                                <AppCheckbox
                                  :id="`accesspoint-checkbox-${accessPoint.id}`"
                                  :name="`accesspoint-checkbox-${accessPoint.id}`"
                                  @change="
                                    handleAccessPointClick(
                                      accessPoint.id,
                                      locality.locality.id,
                                      locality.accessPoints
                                    )
                                  "
                                />
                              </td>
                              <td>
                                <a
                                  v-if="
                                    (!isEdit &&
                                      accessPoint.captivePortal &&
                                      accessPoint.captivePortal.id > 0) ||
                                    (isEdit &&
                                      accessPoint.captivePortal &&
                                      portal &&
                                      accessPoint.captivePortal.id != portal.id)
                                  "
                                  class="tooltip text-warning mr-2 inline-block"
                                  href="javascript:void(0)"
                                  v-tippy="
                                    `Punto de acceso ya está asignado al portal: ${accessPoint.captivePortal.name}`
                                  "
                                >
                                  <Icon name="alert-triangle" />
                                </a>
                                {{ accessPoint.name }}
                              </td>
                              <td>{{ accessPoint.macAddress }}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <div
                        class="alert alert-secondary show flex items-center"
                        role="alert"
                        v-else
                      >
                        <Icon name="alert-circle" class-icon="mr-2" /> No se han
                        encontrado Access Points registrados para esta
                        localidad.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </tab-content>
        <!-- end tab access points -->

        <!-- tab Ads -->
        <tab-content
          title="Publicidad"
          icon="fa fa-ad"
          :before-change="handleValidateTabAds"
        >
          <div class="grid grid-cols-12">
            <div class="col-span-12 mb-3">
              <AppCheckbox
                id="ads-checkbox"
                name="ads-checkbox"
                title="Al activar esta opción se mostrará publicidad en el portal al usuario antes de acceder a la red."
                v-model="portalFormState.useAds"
              />
              <label class="ml-1 mt-2">Activar publicidad</label>
            </div>
            <template v-if="portalFormState.useAds">
              <div class="col-span-12 mb-2">
                <FormGroup
                  label="Imagen o Video"
                  required
                  :error="
                    $v.advertisingMedia.$error
                      ? String($v.advertisingMedia.$errors[0].$message)
                      : ''
                  "
                >
                  <template #append-label v-if="portalFormState.useAds && $v.advertisingMedia.$model !== ''">
                    <AppButton
                      color="primary"
                      outline
                      class="text-xs h-6 ml-2"
                      size="sm"
                      @click="watchAdvertising"
                    >
                      <Icon
                        name="eye"
                        :width="13"
                        :height="13"
                        class-icon="mr-1"
                      />
                      Ver publicidad
                    </AppButton>
                  </template>
                  <AppInputFile
                    accept="image/png, image/jpeg, video/mp4, image/jpg, image/webp"
                    v-model="$v.advertisingMedia.$model"
                    :error="$v.advertisingMedia.$error"
                    base64
                    @change="handleChangeAdvertisingMedia"
                  />
                </FormGroup>
                <div class="flex flex-row">
                  <Icon
                    name="alert-circle"
                    :width="30"
                    :height="30"
                    class-icon="mr-2"
                  />
                  <label class="font-medium text-gray-500">Se sugiere que los archivos de imagen o video no excedan los 5 MB para asegurar un tiempo de carga óptimo del portal cautivo.</label>
                </div>
              </div>
              <div class="col-span-12 mb-2">
                <FormGroup
                  label="Tiempo mínimo de duración de la publicidad (segundos)"
                  required
                  :error="
                    $v.advertisingTime.$error
                      ? String($v.advertisingTime.$errors[0].$message)
                      : ''
                  "
                >
                  <AppInput
                    type="number"
                    min="1"
                    v-model="$v.advertisingTime.$model"
                    :error="$v.advertisingTime.$error"
                    required
                  />
                </FormGroup>
              </div>
            </template>
          </div>
        </tab-content>
        <!-- End tab Ads-->

        <template #finish>
          <AppButton
            color="primary"
            size="md"
            type="submit"
            class="w-32"
            :disabled="saving"
          >
            <Loader
              color="white"
              type="bars"
              :size="20"
              classIcon="mr-2"
              v-if="saving"
            />
            <template v-if="!saving">Guardar</template>
          </AppButton>
        </template>
      </form-wizard>
    </AppForm>
  </div>
  <div class="col-span-6">
    <PhonePreview>
      <PortalVue
        ref="portalVueRef"
        :logo="portalFormState.logo"
        :logo-size="portalFormState.logoSize"
        :welcome-message="portalFormState.welcomeMessage"
        :text-color="portalFormState.textColor"
        :bg-color="portalFormState.backgroundColor"
        :bg-image="portalFormState.backgroundImage"
        :button-color="portalFormState.buttonColor"
        :button-text-color="portalFormState.buttonTextColor"
        :fields="portalFormState.fields"
        :apply-policies-privacy="portalFormState.usePrivacyPolicy"
        :policies-privacy="companySelected ? companySelected.privacyPolicy : ''"
        :is-preview="true"
        :button-text="portalFormState.buttonText"
        :font-type="portalFormState.fontType"
        :use-ads="portalFormState.useAds"
        :advertising-media="portalFormState.advertisingMedia"
        :advertising-time="portalFormState.advertisingTime"
      />
    </PhonePreview>
  </div>
  <Modal
    v-model="showModalFields"
    title="Agregar Campo al Formulario"
    @ok="formAddField.add()"
    @hide="
      fieldEdit = null;
      indexFieldEdit = null;
    "
  >
    <FormAddField
      ref="formAddField"
      :field="fieldEdit"
      :field-types="fieldTypes"
      :apply-loyalty-integration="applyLoyaltyInCaptivePortal"
      @add="addField"
      v-if="showModalFields"
      :has-Connections="hasConnections"
    />
  </Modal>
</template>
<script lang="ts" setup>
// vue
import { PropType, computed, ComputedRef, onMounted, ref, Ref } from "vue";

// vue-router
import { useRouter } from "vue-router";

// store
import useAuthStore from "../../../stores/authStore";

// services
import PortalService from "../../../services/portalService";

// types
import {
  PortalRequest,
  Portal,
  CaptivePortalIntegration,
} from "../../../types/portalTypes";
import { SelectOptionsProp } from "../../../types/propsInputTypes";
import { FieldForm } from "../../../types/fieldTypes";
import { LocationGroupedWithAccessPoints } from "../../../types/locationTypes";

// components
import AppSelect from "../../../components/AppSelect.vue";
import FormGroup from "../../../components/form/FormGroup.vue";
import AppForm from "../../../components/AppForm.vue";
import AppInput from "../../../components/AppInput.vue";
import AppInputFile from "../../../components/AppInputFile.vue";
import AppButton from "../../../components/AppButton.vue";
import Icon from "../../../components/Icon.vue";
import Modal from "../../../components/Modal.vue";
import Loader from "../../../components/loader/Loader.vue";
import PhonePreview from "../../../components/PhonePreview.vue";
import FormAddField from "./FormAddField.vue";
import Alert from "../../../components/Alert.vue";
import TableFields from "./TableFields.vue";
import AppCheckbox from "../../../components/AppCheckbox.vue";
import PortalVue from "../../public/Portal.vue";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
// @ts-ignore
import { FormWizard, TabContent } from "vue3-form-wizard";

// hooks
import useCompanies from "../../../hooks/useCompanies";
import portalFormValidation from "../../../validations/partals/portalFormValidations";
import useUser from "../../../hooks/useUser";
import useFieldTypes from "../../../hooks/useFieldTypes";
import useLocationGroupedWithAccessPoints from "../../../hooks/useLocationsGroupedWithAccessPoints";

// constants
import {
  BACKGROUND_TYPES,
  PRESENTATION_FREQUENCY_OPTIONS,
  FREQUENCY_ALWAYS,
} from "../../../constants/portals";
import userRoles from "../../../constants/rolesUser";
import { CUSTOMER_INTEGRATION_LOYALTY } from "../../../constants/customerIntegration";
import { LOYALTY_DEFAULT_INPUTS } from "../../../constants/loyaltyInputs";
import { FONT_TYPE_OPTIONS, getFontFamily } from "../../../constants/fonts";

// utils
import notifications from "../../../utils/notificationsUtils";
import { createUrlImage } from "../../../helpers/image";
import { welcomeMessageConnectionSuccess, validateFileAdvertisingIsValid } from "../../../helpers/portalCaptive";
import { AccessPoint } from "../../../types/accessPoint";

const props = defineProps({
  portal: {
    type: [Object, null] as PropType<Portal | null>,
    required: true,
  },
  loadingConnections: {
    type: Boolean,
    default: false,
  },
  hasConnections: {
    type: Boolean,
    default: false,
  },
});
const { $v, portalFormState, resetPortalForm } = portalFormValidation();
resetPortalForm();
const isEdit = ref(false);
const logoPortalOld = ref("");
const logoChanged = ref(false);
const { userLogged } = useAuthStore();
const applyLoyaltyInCaptivePortal = ref(false);
const oldLoyaltyIntegration: Ref<CaptivePortalIntegration | null> = ref(null);

const { locationsGrouped, getLocationsGroupedWithAccessPoint } =
  useLocationGroupedWithAccessPoints();
const accessPoints: Ref<number[]> = ref([]);
const filtersByLocality: Ref<any> = ref({});

const editor = ClassicEditor;
const configEditor = {
  toolbar: [
    "heading",
    "|",
    "fontfamily",
    "fontsize",
    "|",
    "alignment",
    "|",
    "fontColor",
    "fontBackgroundColor",
    "|",
    "bold",
    "italic",
    "strikethrough",
    "underline",
    "subscript",
    "superscript",
    "|",
    "outdent",
    "indent",
    "|",
    "bulletedList",
    "numberedList",
    "todoList",
    "|",
    "blockQuote",
    "|",
    "undo",
    "redo",
  ],
};

const fieldEdit: Ref<FieldForm | null> = ref(null);
const indexFieldEdit: Ref<number | null> = ref(null);
const formAddField: Ref<any> = ref(null);
const showModalFields = ref(false);
const saving = ref(false);
const minutes = ref(0);
const seconds = ref(0);

const reconnectionOptionSelected = ref(1);
const RECONNECTION_OPTIONS: SelectOptionsProp = [
  { value: 1, text: "Ilimitado" },
  { value: 2, text: "Personalizado" },
];

const advertisingMediaOld = ref("");
const advertisingMediaChanged = ref(false);

const portalVueRef: Ref<InstanceType<typeof PortalVue> | null> = ref(null);

const handleLogo = () => {
  logoChanged.value = true;
};

const handleChangeCompany = async () => {
  portalFormState.url = "";
  portalFormState.useLinkPage = false;
  applyLoyaltyInCaptivePortal.value = false;
  handleChangeApplyLoyalty();

  if (portalFormState.companyId) {
    await getLocationsGroupedWithAccessPointByCompany(
      portalFormState.companyId
    );
  }
};

if (props.portal) {
  const p = props.portal;
  isEdit.value = true;
  portalFormState.backrgoundType = p.backrgoundType;
  portalFormState.backgroundColor = p.backgroundColor;
  portalFormState.backgroundImage = p.backgroundImage
    ? createUrlImage(p.backgroundImage)
    : null;
  portalFormState.companyId = p.company.id;
  portalFormState.fields = p.fields;
  portalFormState.logo = p.logo ? createUrlImage(p.logo) : "";
  logoPortalOld.value = p.logo ? p.logo : "";
  portalFormState.maxSessionTime = p.maxSessionTime;
  portalFormState.name = p.name;
  portalFormState.url = p.url;
  portalFormState.welcomeMessage = p.welcomeMessage;
  portalFormState.textColor = p.textColor;
  portalFormState.buttonColor = p.buttonColor;
  portalFormState.buttonTextColor = p.buttonTextColor;
  portalFormState.usePrivacyPolicy = true;
  portalFormState.backrgoundType = p.backgroundImage
    ? BACKGROUND_TYPES.IMAGE
    : BACKGROUND_TYPES.COLOR;
  portalFormState.logoSize = p.logoSize;
  portalFormState.useLinkPage = p.useLinkPage;
  portalFormState.presentationFrequencyForm = p.presentationFrequencyForm;
  portalFormState.alertWelcomeText = p.alertWelcomeText;
  portalFormState.successTextButton = p.successTextButton;
  portalFormState.successTextDescription = p.successTextDescription;
  portalFormState.successTextTitle = p.successTextTitle;
  portalFormState.buttonText = p.buttonText;
  portalFormState.captivePortalIntegrations = p.captivePortalIntegrations;
  portalFormState.fontType = p.fontType > 0 ? p.fontType : 2;
  portalFormState.popUpBackgroundColor = p.popUpBackgroundColor;
  portalFormState.macConnectionsLimitHours = p.macConnectionsLimitHours;
  portalFormState.alertReconnectionText = p.alertReconnectionText;

  // if loyalty integration is activated set checkbox applyLoyaltyIntegration to true
  if (p.captivePortalIntegrations) {
    const loyaltyIntegration = p.captivePortalIntegrations.find(
      (c) => c.integrationCustomerId == CUSTOMER_INTEGRATION_LOYALTY
    );
    if (loyaltyIntegration) {
      applyLoyaltyInCaptivePortal.value = true;
      oldLoyaltyIntegration.value = {
        id: loyaltyIntegration.id,
        integrationCustomerId: loyaltyIntegration.integrationCustomerId,
      };
    } else {
      oldLoyaltyIntegration.value = null;
    }
  }

  // convert maxSessionTime to minutes and seconds
  minutes.value = Math.floor(p.maxSessionTime / 60);
  seconds.value = p.maxSessionTime % 60;

  // set options selected in reconnectionOptionSelected
  if (p.macConnectionsLimitHours > 0) {
    reconnectionOptionSelected.value = 2;
  }

  // advertising
  portalFormState.useAds = p.useAds;
  portalFormState.advertisingMedia = p.advertisingMedia
    ? createUrlImage(p.advertisingMedia)
    : "";
  advertisingMediaOld.value = p.advertisingMedia ? p.advertisingMedia : "";
  portalFormState.advertisingTime = p.advertisingTime;
  advertisingMediaChanged.value = false;
}

const router = useRouter();

const { getFieldTypes, fieldTypes } = useFieldTypes();
getFieldTypes();

const { user, getUser } = useUser();
const { getCompanies, companies } = useCompanies();
const companiesOptions: ComputedRef<SelectOptionsProp> = computed(() => {
  return companies.value.map((c) => {
    return {
      value: c.id,
      text: c.name,
    };
  });
});

const addField = (field: FieldForm) => {
  if (indexFieldEdit.value !== null) {
    $v.value.fields.$model[indexFieldEdit.value] = {
      ...field,
    };
  } else {
    $v.value.fields.$model.push({
      fieldTypeId: field.fieldTypeId,
      label: field.label,
      options: field.options,
      key: field.key,
    });
  }
  showModalFields.value = false;
  fieldEdit.value = null;
  indexFieldEdit.value = null;
};

const deleteField = (index: number) => {
  $v.value.fields.$model.splice(index, 1);
};

const editField = (indexField: number) => {
  fieldEdit.value = $v.value.fields.$model[indexField];
  indexFieldEdit.value = indexField;
  showModalFields.value = true;
};

const save = async () => {

  if (!await handleValidateTabAds()) return;

  saving.value = true;
  if (portalFormState.backgroundImage) {
    portalFormState.backgroundColor = null;
  } else {
    portalFormState.backgroundImage = null;
  }
  const body: PortalRequest = {
    captivePortal: {
      backgroundColor: portalFormState.backgroundColor,
      backgroundImage: portalFormState.backgroundImage,
      backrgoundType: portalFormState.backrgoundType,
      buttonColor: portalFormState.buttonColor,
      buttonTextColor: portalFormState.buttonTextColor,
      buttonText: portalFormState.buttonText,
      company: {
        id:
          userLogged?.role?.id == userRoles.ADMIN_ROL.id
            ? Number(portalFormState.companyId)
            : Number(user.value.company?.id),
      },
      fields: [...portalFormState.fields],
      logo: portalFormState.logo,
      maxSessionTime: portalFormState.maxSessionTime,
      name: portalFormState.name,
      textColor: portalFormState.textColor,
      url: portalFormState.url,
      welcomeMessage: portalFormState.welcomeMessage,
      usePrivacyPolicy: portalFormState.usePrivacyPolicy,
      logoSize: portalFormState.logoSize,
      useLinkPage: portalFormState.useLinkPage,
      presentationFrequencyForm: portalFormState.presentationFrequencyForm,
      alertWelcomeText: portalFormState.alertWelcomeText,
      successTextButton: portalFormState.successTextButton,
      successTextDescription: portalFormState.successTextDescription,
      successTextTitle: portalFormState.successTextTitle,
      fontType: portalFormState.fontType,
      popUpBackgroundColor: portalFormState.popUpBackgroundColor,
      captivePortalIntegrations: [],
      macConnectionsLimitHours:
        reconnectionOptionSelected.value == 2
          ? portalFormState.macConnectionsLimitHours
          : 0,
      alertReconnectionText: portalFormState.alertReconnectionText,
      useAds: portalFormState.useAds,
      advertisingMedia: portalFormState.useAds
        ? portalFormState.advertisingMedia
        : null,
      advertisingTime: portalFormState.useAds
        ? portalFormState.advertisingTime
        : 0,
    },
    accessPoints: accessPoints.value,
  };

  // add loyalty integration to request
  if (applyLoyaltyInCaptivePortal.value) {
    if (oldLoyaltyIntegration.value != null) {
      body.captivePortal.captivePortalIntegrations.push(
        oldLoyaltyIntegration.value
      );
    } else {
      body.captivePortal.captivePortalIntegrations.push({
        integrationCustomerId: CUSTOMER_INTEGRATION_LOYALTY,
        id: 0,
      });
    }
  }

  if (isEdit.value) {
    body.captivePortal.id = props.portal?.id;
    if (!logoChanged.value) {
      body.captivePortal.logo = logoPortalOld.value;
    }

    if (!advertisingMediaChanged.value) {
      body.captivePortal.advertisingMedia = advertisingMediaOld.value;
    }
  }

  // validate that all access points ins't assigned to another portal
  const accessPointsAssignedInBody = locationsGrouped.value
    .map((l) => l.accessPoints)
    .flat()
    .filter((a) => {
      if (!isEdit.value) {
        return accessPoints.value.includes(a.id) && a.captivePortal;
      }
      return (
        accessPoints.value.includes(a.id) &&
        a.captivePortal &&
        a.captivePortal.id != props.portal?.id
      );
    });

  if (accessPointsAssignedInBody.length > 0) {
    const acceptChanges = await notifications.confirm(
      `<p style='margin-bottom:10px;'>Ha seleccionado puntos de acceso que ya se encuentran asociados a otro portal cautivo, si continua será(n) desvinculado(s) del portal anterior y asociados a este.</p>
      <p>Los access points seleccionados son:</p>
      <ul style='margin-bottom:10px;'>
      ${accessPointsAssignedInBody
        .map((ap) => {
          return `<li>- ${ap.name} <strong>(${ap.captivePortal.name})</strong></li>`;
        })
        .join(" ")}</ul>
      ¿Está seguro que desea guardar los cambios?`
    );

    if (!acceptChanges) {
      saving.value = false;
      return;
    }
  }

  const request = isEdit.value
    ? PortalService.udpate(body)
    : PortalService.save(body);
  request
    .then(async () => {
      notifications.success();
      await resetPortalForm();
      router.push({
        name: "portals.list",
      });
    })
    .catch((error) => {
      notifications.error(error);
    })
    .finally(() => {
      saving.value = false;
    });
};

const companySelected = computed(() => {
  if (userLogged?.role?.id == userRoles.ADMIN_ROL.id) {
    const c = companies.value.find((c) => c.id == portalFormState.companyId);
    if (c) {
      return c;
    }
    return null;
  } else {
    return user.value.company;
  }
});

const useLoyaltyIntegration = computed(() => {
  if (companySelected.value) {
    return (
      companySelected.value.integrationCustomer == CUSTOMER_INTEGRATION_LOYALTY
    );
  }
  return false;
});

const showSuccessPopUp = () => {
  welcomeMessageConnectionSuccess(
    portalFormState.successTextTitle,
    portalFormState.successTextDescription,
    portalFormState.maxSessionTime / 60,
    portalFormState.logo,
    portalFormState.successTextButton,
    portalFormState.buttonColor,
    true,
    portalFormState.popUpBackgroundColor,
    portalFormState.textColor,
    getFontFamily(portalFormState.fontType)
  );
};

const showWelcomePopUp = () => {
  welcomeMessageConnectionSuccess(
    "¡Bienvenido de nuevo {usuario}!",
    portalFormState.alertWelcomeText,
    portalFormState.maxSessionTime / 60,
    portalFormState.logo,
    portalFormState.successTextButton,
    portalFormState.buttonColor,
    true,
    portalFormState.popUpBackgroundColor,
    portalFormState.textColor,
    getFontFamily(portalFormState.fontType)
  );
};

const showAlertReconnectionPopUp = () => {
  const message = portalFormState.alertReconnectionText.replace(
    "%m",
    `${portalFormState.macConnectionsLimitHours * 60} minutos`
  );
  welcomeMessageConnectionSuccess(
    "",
    message,
    0,
    portalFormState.logo,
    portalFormState.successTextButton,
    portalFormState.buttonColor,
    true,
    portalFormState.popUpBackgroundColor,
    portalFormState.textColor,
    getFontFamily(portalFormState.fontType)
  );
};

// Loyalty integration
const addLoyaltyFieldsToForm = () => {
  LOYALTY_DEFAULT_INPUTS.forEach((input) => {
    const field = fieldTypes.value.find((f) => f.name == input.type);
    if (field) {
      const loyaltyField: FieldForm = {
        fieldTypeId: Number(field.id),
        label: input.label,
        options: [],
        key: input.key,
      };
      addField(loyaltyField);
    }
  });
};

const removeLoyaltyFields = () => {
  const fields = $v.value.fields.$model;
  const loyaltyFields = fields.filter((field: FieldForm) => {
    return LOYALTY_DEFAULT_INPUTS.some((input) => input.key == field.key);
  });
  loyaltyFields.forEach((field: FieldForm) => {
    const index = fields.findIndex((f: FieldForm) => f.key == field.key);
    deleteField(index);
  });
};

const handleChangeApplyLoyalty = () => {
  if (applyLoyaltyInCaptivePortal.value) {
    portalFormState.fields = [];
    addLoyaltyFieldsToForm();
    portalFormState.presentationFrequencyForm = FREQUENCY_ALWAYS;
  } else {
    removeLoyaltyFields();
  }
};

const handleAccessPointClick = (
  accessPointId: number,
  locatityId: number,
  totalAccessPoints: AccessPoint[]
) => {
  const index = accessPoints.value.findIndex((a) => a == accessPointId);
  const checkboxLocality = document.getElementById(
    `locations-checkbox-${locatityId}`
  ) as HTMLInputElement;
  if (index >= 0) {
    accessPoints.value.splice(index, 1);
    // unchecked checkbox locality
    if (checkboxLocality) {
      checkboxLocality.checked = false;
    }
  } else {
    accessPoints.value.push(accessPointId);
    const accessPointsSelected = accessPoints.value.filter((a) =>
      totalAccessPoints.some((ap) => ap.id == a)
    );
    // checked checkbox locality
    if (
      checkboxLocality &&
      totalAccessPoints.length == accessPointsSelected.length
    ) {
      checkboxLocality.checked = true;
    }
  }
};

const handleSelectAllLocalityClick = (
  value: boolean,
  localityGroupedItem: LocationGroupedWithAccessPoints
) => {
  // clear filters
  filtersByLocality.value[localityGroupedItem.locality.id].name = "";
  filtersByLocality.value[localityGroupedItem.locality.id].macAddress = "";

  // checked or unchecked all access points
  if (value) {
    localityGroupedItem.accessPoints.forEach((accessPoint) => {
      const apAdded = accessPoints.value.find((ap) => ap == accessPoint.id);
      if (apAdded) {
        return;
      }

      accessPoints.value.push(accessPoint.id);
      // checked checkbox access point
      const checkbox = document.getElementById(
        `accesspoint-checkbox-${accessPoint.id}`
      ) as HTMLInputElement;
      if (checkbox) {
        checkbox.checked = true;
      }
    });
  } else {
    localityGroupedItem.accessPoints.forEach((accessPoint) => {
      const index = accessPoints.value.findIndex((ap) => ap == accessPoint.id);
      if (index >= 0) {
        accessPoints.value.splice(index, 1);
      }

      // unchecked checkbox access point
      const checkbox = document.getElementById(
        `accesspoint-checkbox-${accessPoint.id}`
      ) as HTMLInputElement;
      if (checkbox) {
        checkbox.checked = false;
      }
    });
  }
};

const getLocationsGroupedWithAccessPointByCompany = async (
  companyId: number
) => {
  filtersByLocality.value = {};
  await getLocationsGroupedWithAccessPoint(companyId, 1, 10000);

  locationsGrouped.value.forEach((locality) => {
    filtersByLocality.value[locality.locality.id] = {
      name: "",
      macAddress: "",
    };
  });

  // get access points assigned to portal if is edit
  if (isEdit.value && props.portal?.id) {
    const accessPointsPortalResponse =
      await PortalService.getAccessPointsAssigned(props.portal.id);
    const aps = accessPointsPortalResponse.data.data.accessPoints;
    locationsGrouped.value.forEach((locality) => {
      if (locality.accessPoints.length > 0) {
        locality.accessPoints.forEach((accessPoint) => {
          const ap = aps.find((ap) => ap == accessPoint.id);
          if (ap) {
            // get checkbox access point
            const checkbox = document.getElementById(
              `accesspoint-checkbox-${accessPoint.id}`
            ) as HTMLInputElement;
            if (checkbox) {
              checkbox.click();
            }
          }
        });
      }
    });
  }
};

const handleValidateTabCaptivePortalSection = async () => {
  await $v.value.$touch();
  // validate that all fields in captive portal section are valid
  const {
    companyId,
    name,
    logo,
    logoSize,
    welcomeMessage,
    buttonText,
    url,
    fontType,
    backgroundColor,
    backgroundImage,
    macConnectionsLimitHours,
  } = $v.value;
  if (
    companyId.$error ||
    name.$error ||
    logo.$error ||
    logoSize.$error ||
    welcomeMessage.$error ||
    buttonText.$error ||
    url.$error ||
    fontType.$error ||
    backgroundColor.$error ||
    backgroundImage.$error
  ) {
    return false;
  }

  const _minutes = Number(minutes.value);
  const _seconds = Number(seconds.value);

  if (_minutes < 0 || _seconds < 0) {
    notifications.error("El tiempo de sesión no puede ser menor a 0.");
    return false;
  }

  // convert minutes to seconds
  portalFormState.maxSessionTime = _minutes * 60 + _seconds;

  // validate time for reconnect
  if (
    reconnectionOptionSelected.value == 2 &&
    (macConnectionsLimitHours.$error || macConnectionsLimitHours.$model <= 0)
  ) {
    return false;
  }

  // reset validations
  $v.value.$reset();

  return true;
};

const handleValidateTabFormSection = async () => {
  if (isEdit.value && props.loadingConnections) {
    notifications.error(
      "No se pueden editar los campos del portal, estamos validando si existen conexiones."
    );
    return false;
  }

  await $v.value.$touch();
  // validate that all fields in form section are valid
  if ($v.value.fields.$error) {
    return false;
  }

  // reset validations
  $v.value.$reset();

  return true;
};

// Advertising feature
const handleValidateTabPopupSection = async () => {
  await $v.value.$touch();
  // validate that all fields in popup section are valid
  const {
    popUpBackgroundColor,
    successTextTitle,
    successTextDescription,
    successTextButton,
    alertWelcomeText,
  } = $v.value;

  if (
    popUpBackgroundColor.$error ||
    successTextTitle.$error ||
    successTextDescription.$error ||
    successTextButton.$error ||
    alertWelcomeText.$error
  ) {
    return false;
  }

  // reset validations
  $v.value.$reset();

  return true;
};

const handleValidateTabAds = async () => {
  await $v.value.$touch();
  // validate that all fields in popup section are valid
  const { advertisingMedia, advertisingTime } = $v.value;

  if (portalFormState.useAds) {
    if (advertisingMedia.$error || advertisingTime.$error) {
      return false;
    } else {
      if (!advertisingMedia.$model) return false

      // valid file loaded
      const { isValid } = validateFileAdvertisingIsValid(advertisingMedia.$model)
      if (!isValid) {
        notifications.error("Archivo seleccionado para la publicidad es inválido, los formatos permitidos son: .jpg, .jpeg, .png, .mp4")
        return false
      };
    }
  }


  // reset validations
  $v.value.$reset();

  return true;
};

const handleChangeAdvertisingMedia = () => {
  advertisingMediaChanged.value = true;
};

const watchAdvertising = () => {
  portalVueRef.value?.watchAdvertising();
};

onMounted(async () => {
  if (userLogged?.role?.id == userRoles.ADMIN_ROL.id) {
    getCompanies();
  } else {
    await getUser(Number(userLogged?.id));
    if (user.value.company) {
      portalFormState.companyId = user.value.company?.id;
    }
  }

  if (portalFormState.companyId && portalFormState.companyId > 0) {
    await getLocationsGroupedWithAccessPointByCompany(
      portalFormState.companyId
    );
  }

  window.onkeydown = (event) => {
    if (event.key == "F2" && !showModalFields.value) {
      showModalFields.value = true;
    }
  };
});
</script>

<style>
.form-portal-captive .ck .ck .ck-content {
  min-height: 120px !important;
}

.table-accesspoints td {
  padding: 0.5rem !important;
}
</style>
