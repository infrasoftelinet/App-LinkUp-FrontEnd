<template>
  <!-- Modal Technological Ally -->
  <div
    id="authOverlay"
    class="fixed z-10 left-0 top-0 h-full w-full flex items-center justify-center py-3 px-2 overflow-y-auto bg-white/80 backdrop-blur-sm scale-y-0 -translate-x-full opacity-0 origin-center"
  >
    <a class="fspopup__close" href="javascript:void(0)"></a>
    <div
      id="fourth"
      class="bg-white/0 max-w-xl sm:mx-auto md:m-auto mb-0 sm:mb-auto p-3 border border-white/0 rounded-2xl shadow-sm"
    >
      <div
        id="second"
        class="bg-white w-full rounded-xl shadow-sm scale-y-0 opacity-0"
      >
        <div id="third" class="relative scale-y-0 opacity-0">
          <img
            v-if="fileType === 'image' && props.fileUrl"
            :src="props.fileUrl"
            loading="lazy"
            class="w-full rounded-xl image-modal"
          />
          <div id="section-video"></div>
          <div v-if="fileType === 'other'" class="p-5">
            <Alert color="danger">
              <Icon
                name="x-circle"
                :width="50"
                :height="50"
                class-icon="mr-2"
              />
              El archivo no es compatible, por favor intente con otro archivo.
              Los formatos permitidos son: .jpg, .jpeg, .png, .mp4
            </Alert>
          </div>
          <div
            id="section-sky-advertising"
            class="section-sky-advertising w-full flex"
          >
            <AppButton
              class="w-auto my-5 mx-auto"
              :style="{
                backgroundColor: buttonColor,
                borderColor: buttonColor,
                color: buttonTextColor,
                minWidth: '100px',
              }"
              :disabled="loading || !skipAdvertising"
              @click="send"
            >
              <Loader
                :color="buttonTextColor"
                type="bars"
                :size="20"
                classIcon="mr-2"
                v-if="loading"
              />
              <template v-else>Continuar</template>
            </AppButton>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// vue
import { PropType, Ref, ref } from "vue";

// gsap
import { gsap } from "gsap";

// components
import AppButton from "./AppButton.vue";
import Loader from "./loader/Loader.vue";
import Alert from "./Alert.vue";
import Icon from "./Icon.vue";

// helpers
import { validateFileAdvertisingIsValid } from "../helpers/portalCaptive";

const props = defineProps({
  fileUrl: {
    type: String as PropType<string | null>,
    required: true,
  },
  advertisingTime: {
    type: Number as PropType<number>,
    required: true,
    default: 0,
  },
  buttonColor: {
    type: String as PropType<string>,
    required: true,
  },
  buttonTextColor: {
    type: String as PropType<string>,
    required: true,
  },
  loading: {
    type: Boolean as PropType<boolean>,
    required: true,
  },
  isPreview: {
    type: Boolean as PropType<boolean>,
    required: false,
    default: false,
  },
});

const emit = defineEmits(["close"]);

const authAnimation: Ref<any> = ref(null);
const fileType: Ref<"image" | "video" | "other"> = ref("image");
const skipAdvertising: Ref<boolean> = ref(false);
const fileValid: Ref<boolean> = ref(true);

const openAuthModal = () => {
  // @ts-ignore
  authAnimation.value = gsap
    .timeline({ defaults: { ease: "power2.inOut" } })
    .to("#authOverlay", {
      scaleY: 0.01,
      x: 1,
      opacity: 1,
      display: "flex",
      duration: 0.4,
    })
    .to("#authOverlay", {
      scaleY: 1,
      background: "rgba(255,255,255,0.16)",
      duration: 0.6,
    })
    .to(
      "#authOverlay #second",
      { scaleY: 1, opacity: 1, duration: 0.6 },
      "-=0.4"
    )
    .to(
      "#authOverlay #third",
      { scaleY: 1, opacity: 1, duration: 0.4 },
      "-=0.2"
    )
    .to(
      "#authOverlay #fourth",
      {
        background: "rgba(255,255,255,0.3)",
        border: "1px solid rgba(255,255,255,0.3)",
        duration: 0.8,
      },
      "-=0.4"
    );

  // get file type
  fileValid.value = true;
  getFileType();

  // create video and add to section
  if (fileType.value === "video") {
    createVideoAndAddToSection();
  }

  // set timeout to skip advertising
  setTimeout(() => {
    skipAdvertising.value = true;

    // add animation to section section-sky-advertising
    gsap.to("#section-sky-advertising", {
      display: "flex",
      duration: 0.5,
      ease: "power2.inOut",
    });
  }, props.advertisingTime * 1000);
};

const isFileValid = () => {
  return fileValid.value;
};

const createVideoAndAddToSection = () => {
  const video = document.createElement("video");
  video.src = props.fileUrl ?? "";
  video.autoplay = !0;
  video.loop = true;
  video.preload = "auto";
  video.style.width = "100%";
  video.style.borderRadius = "10px";
  video.style.marginTop = "20px";

  const sectionVideo = document.getElementById("section-video");
  sectionVideo?.appendChild(video);
};

const removeVideo = () => {
  const sectionVideo = document.getElementById("section-video");
  if (sectionVideo) sectionVideo.innerHTML = "";
};

const getFileType = () => {
  if (props.fileUrl) {
    const { type, isValid } = validateFileAdvertisingIsValid(props.fileUrl);
    fileType.value = type;
    fileValid.value = isValid;
  }
};

const closeAuthModal = () => {
  // hide section section-sky-advertising
  gsap.to("#section-sky-advertising", {
    display: "none",
    duration: 0.5,
    ease: "power2.inOut",
  });

  authAnimation.value
    .reverse()
    .timeScale(-1.6)
    .eventCallback("onReverseComplete", () => {
      skipAdvertising.value = false;
      removeVideo();
      authAnimation.value.clear();
    });
};

const send = () => {
  if (props.isPreview) {
    closeAuthModal();
  }
  emit("close");
};

defineExpose({
  openAuthModal,
  isFileValid,
});
</script>
<style scoped>
.image-modal {
  cursor: pointer;
}

.modal-technological-ally {
  display: flex;
  justify-content: center;
  align-items: center;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1000;
}

.modal-technological-ally-content {
  background-color: #fff;
  border-radius: 10px;
  padding: 20px;
  width: 80%;
  max-width: 600px;
}

.modal-technological-ally-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-technological-ally-title {
  font-size: 24px;
  font-weight: 600;
}

.modal-technological-ally-close {
  background-color: transparent;
  border: none;
  cursor: pointer;
}

.modal-technological-ally-body {
  margin-top: 20px;
}

.modal-technological-ally-body-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-technological-ally-body-content-image {
  width: 50%;
}

.modal-technological-ally-body-content-text {
  width: 50%;
}

.modal-technological-ally-body-content-text p {
  font-size: 16px;
  font-weight: 400;
}

#section-sky-advertising {
  display: none;
}

@media screen and (max-width: 425px) {
  .modal-technological-ally-content {
    padding: 10px;
  }

  .modal-technological-ally-title {
    font-size: 20px;
  }

  .modal-technological-ally-body-content {
    flex-direction: column;
  }

  .modal-technological-ally-body-content-image {
    width: 100%;
  }

  .modal-technological-ally-body-content-text {
    width: 100%;
    margin-top: 20px;
  }

  .modal-technological-ally-body-content-text p {
    font-size: 14px;
  }
}
</style>
