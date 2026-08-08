import { ref, Ref } from "vue";
import PortalService from "../services/portalService";
import { Portal } from "../types/portalTypes";
import notificationsUtils from "../utils/notificationsUtils";

const usePortals = () => {
  const portals: Ref<Portal[]> = ref([]);
  const loadingPortals = ref(false);
  const totalPortals = ref(0)
  const pagePortals = ref(1)
  const perPagePortals = ref(10)

  const getPortals = async (page = 1, perPage = 10, companyId: number|null = null) => {
    loadingPortals.value = true;
    try {
      const response = await PortalService.getAll(page, perPage, companyId);
      portals.value = response.data.data;
      totalPortals.value = response.data.total;
      pagePortals.value = page;
      perPagePortals.value = perPage;
    } catch (error) {
      notificationsUtils.error();
    }
    loadingPortals.value = false;
  };

  return { portals, loadingPortals, getPortals, totalPortals, pagePortals, perPagePortals };
};

export default usePortals;
