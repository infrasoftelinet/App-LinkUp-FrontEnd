import { ref } from "vue";

const useClientIp = () => {
  const clientIp = ref("");
  const loadingClientIp = ref(false);

  const getClientIp = async () => {
    loadingClientIp.value = true;
    /* const response = await getClientIpService()
    if (!response.error) {
      clientIp.value = response.ip
    } */
    loadingClientIp.value = false;
  };

  return { clientIp, loadingClientIp, getClientIp };
};

export default useClientIp;
