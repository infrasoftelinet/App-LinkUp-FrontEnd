<template>
  <Audio
    :width="props.size"
    :fill="props.color"
    :class="props.classIcon"
    v-if="props.type == 'audio'"
  />
  <BallTriangle
    :width="props.size"
    :fill="props.color"
    :class="props.classIcon"
    v-if="props.type == 'ball-triangle'"
  />
  <Bars
    :width="props.size"
    :fill="props.color"
    :class="props.classIcon"
    v-if="props.type == 'bars'"
  />
  <Circles
    :width="props.size"
    :fill="props.color"
    :class="props.classIcon"
    v-if="props.type == 'circles'"
  />
  <Hearts
    :width="props.size"
    :fill="props.color"
    :class="props.classIcon"
    v-if="props.type == 'hearts'"
  />
  <Oval
    :width="props.size"
    :stroke="props.color"
    :class="props.classIcon"
    v-if="props.type == 'oval'"
  />
  <Puff
    :width="props.size"
    :stroke="props.color"
    :class="props.classIcon"
    v-if="props.type == 'puff'"
  />
  <Rings
    :width="props.size"
    :stroke="props.color"
    :class="props.classIcon"
    v-if="props.type == 'rings'"
  />
  <SpinningCircles
    :width="props.size"
    :fill="props.color"
    :class="props.classIcon"
    v-if="props.type == 'spinning-circles'"
  />
  <TailSpin
    :width="props.size"
    :color="props.color"
    :class="props.classIcon"
    v-if="props.type == 'tail-spin'"
  />
  <ThreeDots
    :width="props.size"
    :fill="props.color"
    :class="props.classIcon"
    v-if="props.type == 'three-dots'"
  />
</template>
<script lang="ts" setup>
import { PropType } from 'vue'

// components icons
import Audio from '../icons/Audio.vue';
import BallTriangle from '../icons/BallTriangle.vue';
import Bars from '../icons/Bars.vue'
import Circles from '../icons/Circles.vue'
import Hearts from '../icons/Hearts.vue'
import Oval from '../icons/Oval.vue'
import Puff from '../icons/Puff.vue'
import Rings from '../icons/Rings.vue'
import SpinningCircles from '../icons/SpinningCircles.vue'
import TailSpin from '../icons/TailSpin.vue'
import ThreeDots from '../icons/ThreeDots.vue'

const props = defineProps({
  color: {
    type: String,
    required: true
  },
  size: {
    type: Number,
    default: 20
  },
  type: {
    type: String as PropType<'audio'|'ball-triangle'|'bars'|'circles'|'hearts'|'oval'|'puff'|'rings'|'spinning-circles'|'tail-spin'|'three-dots'>,
    default: 'audio'
  },
  classIcon: {
    type: String,
    default: ''
  }
})

</script>
