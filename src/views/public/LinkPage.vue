<template>
  <div
    :class="`grid w-full ${isPreview ? 'h-full' : 'body-portal'} overflow-auto`"
    :style="{
      backgroundColor: bgColor ?? '#ffffff',
      backgroundImage: bgImage ? `url(${bgImage})` : '',
      backgroundSize: 'cover',
    }"
  >
    <div class="col-span-12 align-middle m-auto text-center max-w-xl">
      <div class="grid grid-cols-12 gap-6 intro-x px-8 py-4">
        <div class="col-span-12 align-middle">
          <div class="flex" v-if="logo">
            <img
              :src="logo"
              v-if="logo"
              class="m-auto"
              :class="{ 'max-w-sm': !isPreview }"
              :style="{ width: `${logoSize}%` }"
            />
          </div>
        </div>
        <div class="col-span-12 align-middle">
          <h1 class="text-center" v-if="title">
            {{ title }}
          </h1>
        </div>
        <div class="col-span-12 align-middle">
          <h3 class="text-center" v-if="description">
            {{ description }}
          </h3>
        </div>
        <div v-for="link in links" class="col-span-12 align-middle">
          <a
            :href="isPreview ? '#' : link.url"
            @click.prevent="emit('clickLink', link)"
            :disabled="loading"
          >
            <AppButton
              class="w-full link-button"
              size="lg"
              :style="{
                backgroundColor: link.buttonColor ?? '#ffffff',
                color: link.textColor ?? '#000000',
                borderColor: link.buttonColor ?? '#ffffff',
              }"
              :disabled="loading"
            >
              {{ link.text }}
            </AppButton>
          </a>
        </div>
      </div>
      <div class="grid grid-cols-12 gap-6 intro-x p-3">
        <div class="col-span-12 align-middle" v-if="banner">
          <img :src="banner" class="m-auto" />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// vue
import { PropType, ref, watch } from "vue";
import AppButton from "../../components/AppButton.vue";

// types
import { LinkPageDetailApi } from "../../types/linkPage";

// constants
import { FONTS } from "../../constants/fonts";

const emit = defineEmits(["clickLink"]);

const props = defineProps({
  bgColor: {
    type: String as PropType<string | null>,
    default: null,
  },
  bgImage: {
    type: String as PropType<string | null>,
    default: null,
  },
  logo: {
    type: String as PropType<string | null>,
    default: null,
  },
  banner: {
    type: String as PropType<string | null>,
    default: null,
  },
  title: {
    type: String as PropType<string | null>,
    default: null,
  },
  description: {
    type: String as PropType<string | null>,
    default: null,
  },
  textColor: {
    type: String as PropType<string | null>,
    default: null,
  },
  logoSize: {
    type: Number as PropType<number>,
    default: 100,
  },
  isPreview: {
    type: Boolean,
    default: false,
  },
  links: {
    type: Array as PropType<LinkPageDetailApi[]>,
    default: [],
  },
  fontType: {
    type: Number as PropType<number>,
    default: 2,
  },
  loading: {
    type: Boolean,
    default: false,
  }
});

// @ts-ignore
const font = ref(FONTS[props.fontType]);

watch(
  () => props.fontType,
  (newVal) => {
    // @ts-ignore
    font.value = FONTS[newVal];
  }
);
</script>
<style scoped>
h1,
h3,
label,
a {
  color: v-bind(textColor);
  font-family: v-bind(font);
  letter-spacing: 1px;
  line-height: normal;
}

a {
  text-decoration-line: none;
}

h1 {
  font-weight: 700;
  font-size: 35px;
}

h3 {
  font-weight: 400;
  font-size: 20px;
}

.link-button {
  padding: 10px;
  border-radius: 12px;
  box-shadow: 2px 2px rgb(0 0 0 / 20%);
}

.link-button:hover {
  transform: scale(1.05);
  box-shadow: 2px 2px rgb(0 0 0 / 40%);
}
</style>
