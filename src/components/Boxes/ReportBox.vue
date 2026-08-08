<template>
  <div class="report-box">
    <Box>
      <div class="flex" v-if="icon || textBadge || iconBadge">
        <Icon v-if="icon" :name="icon" :class-icon="classIcon" />
        <div class="ml-auto">
          <slot name="badge">
            <Badge
              v-if="textBadge || iconBadge"
              class="tooltip cursor-pointer"
              :title="titleBadge"
              :color="colorBadge"
            >
              {{ textBadge }}
              <Icon
                v-if="iconBadge"
                :name="iconBadge"
                class-icon="w-4 h-4 ml-0.5"
              />
            </Badge>
          </slot>
        </div>
      </div>
      <slot />
    </Box>
  </div>
</template>
<script lang="ts" setup>
// vue
import { PropType } from "vue";

// types
import { ColorPropOptions, IconPropName } from "../../types/globalTypes";

//  components
import Icon from "../Icon.vue";
import Badge from "../Badge.vue";
import Box from "./Box.vue";
//
defineProps({
  icon: {
    type: String as PropType<IconPropName>,
  },
  classIcon: {
    type: String,
  },
  textBadge: {
    type: String,
    default: "",
  },
  iconBadge: {
    type: String as PropType<IconPropName>,
  },
  titleBadge: {
    type: String,
  },
  colorBadge: {
    type: String as PropType<ColorPropOptions>,
    default: "primary",
  },
});
</script>
