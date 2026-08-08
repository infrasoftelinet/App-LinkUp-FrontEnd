<template>
  <BarChart
    v-if="name == 'bar-chart'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
  <XCircle
    v-if="name == 'x-circle'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
  <Activity
    v-if="name == 'activity'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
  <Search
    v-if="name == 'search'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
  <User
    v-if="name == 'user'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
  <ToggleRight
    v-if="name == 'toggle-right'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
  <ChevronUp
    v-if="name == 'chevron-up'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
  <ChevronDown
    v-if="name == 'chevron-down'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
  <Airplay
    v-if="name == 'airplay'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
  <Home
    v-if="name == 'home'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
  <Users
    v-if="name == 'users'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
  <UserPlus
    v-if="name == 'user-plus'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
  <X
    v-if="name == 'x'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
  <Edit
    v-if="name == 'edit'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
  <Trash
    v-if="name == 'trash'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
  <Layout
    v-if="name == 'layout'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
  <Plus
    v-if="name == 'plus'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
  <Paperclip
    v-if="name == 'paperclip'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
  <Radio
    v-if="name == 'radio'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
  <Minus
    v-if="name == 'minus'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
  <FileText
    v-if="name == 'file-text'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
  <Link
    v-if="name == 'link'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
  <ShoppingCart
    v-if="name == 'shopping-cart'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
  <Wifi
    v-if="name == 'wifi'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
  <WifiOff
    v-if="name == 'wifi-off'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
  <Eye
    v-if="name == 'eye'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
  <MapPin
    v-if="name == 'map-pin'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
  <EyeOff
    v-if="name == 'eye-off'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />

  <AlertClircle
    v-if="name == 'alert-circle'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />

  <AlertTriangle
    v-if="name == 'alert-triangle'"
    :width="width"
    :height="height"
    :fill="fill"
    :stroke="stroke"
    :class="classIcon"
  />
</template>
<script lang="ts" setup>
import { PropType } from "vue";

import BarChart from "./icons/BarChart.vue";
import XCircle from "./icons/XCircle.vue";
import Activity from "./icons/Activity.vue";
import Search from "./icons/Search.vue";
import User from "./icons/User.vue";
import ToggleRight from "./icons/ToggleRight.vue";
import ShoppingCart from "./icons/ShoppingCart.vue";
import Wifi from "./icons/Wifi.vue";
import WifiOff from "./icons/WifiOff.vue";

import { IconPropName } from "../types/globalTypes";
import ChevronUp from "./icons/ChevronUp.vue";
import ChevronDown from "./icons/ChevronDown.vue";
import Airplay from "./icons/Airplay.vue";
import Home from "./icons/Home.vue";
import Users from "./icons/Users.vue";
import UserPlus from "./icons/UserPlus.vue";
import X from "./icons/X.vue";
import Edit from "./icons/Edit.vue";
import Trash from "./icons/Trash.vue";
import Layout from "./icons/Layout.vue";
import Plus from "./icons/Plus.vue";
import Paperclip from "./icons/Paperclip.vue";
import Radio from "./icons/Radio.vue";
import Minus from "./icons/Minus.vue";
import FileText from "./icons/FileText,.vue";
import Link from "./icons/Link.vue";
import Eye from "./icons/Eye.vue";
import MapPin from "./icons/MapPin.vue";
import EyeOff from "./icons/EyeOff.vue";
import AlertClircle from "./icons/AlertCircle.vue";
import AlertTriangle from "./icons/AlertTriangle.vue";

defineProps({
  name: {
    type: String as PropType<IconPropName>,
    required: true,
  },
  width: {
    type: Number,
    default: 24,
  },
  height: {
    type: Number,
    default: 24,
  },
  fill: {
    type: String,
    default: "none",
  },
  stroke: {
    type: String,
    default: "currentColor",
  },
  classIcon: {
    type: String,
  },
});
</script>
