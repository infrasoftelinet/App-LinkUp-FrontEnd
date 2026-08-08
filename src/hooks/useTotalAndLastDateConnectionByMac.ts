import { ref, Ref } from "vue";
import PortalAccessService from "../services/portalAccessService";
import { ResponseTotalAndDateLastConnection } from "../types/connectionType";
import notificationsUtils from "../utils/notificationsUtils";
import portalAccessService from "../services/portalAccessService";

const useTotalAndLastDateConnectionByMac = () => {
  const totalConnectionsByMac = ref(0);
  const lastConnectionDateByMac = ref('');
  const loadingTotalAndLastDateConnection = ref(false);

  const getTotalAndLastDateConnection = async (companyId: number, mac: string) => {
    loadingTotalAndLastDateConnection.value = true;
    try {
      const response = await portalAccessService.getTotalAndLastDateConnectionByMac(
        companyId,
        mac
      );
      totalConnectionsByMac.value = response.data.data.totalConnection;
      lastConnectionDateByMac.value = response.data.data.lastDateConnection;
    } catch (error) {
      notificationsUtils.error();
    }
    loadingTotalAndLastDateConnection.value = false;
  };

  return { totalConnectionsByMac, lastConnectionDateByMac, loadingTotalAndLastDateConnection, getTotalAndLastDateConnection };
};

export default useTotalAndLastDateConnectionByMac;
