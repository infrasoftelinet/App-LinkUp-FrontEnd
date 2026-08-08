import { ref, Ref } from "vue";
import ConnectionService from "../services/portalAccessService";
import { Connection } from "../types/connectionType";
import notificationsUtils from "../utils/notificationsUtils";
import { SortType } from "vue3-easy-data-table";

const useConnectionsReport = () => {
  const connections: Ref<Connection[]> = ref([]);
  const loadingConnections = ref(false);
  const totalConnections = ref(0)

  const getConnections = async (client: number, portal: number, accessPoint: number|null, initialDate: string|null = null, finalDate:string|null = null, page = 1, perPage = 10, locationId: number|null, sortBy: string, sortType: SortType, clientMac: string | undefined = undefined) => {
    loadingConnections.value = true;
    try {
      const response = await ConnectionService.getConnectionsReport(client, portal, accessPoint, initialDate, finalDate, page, perPage, locationId, sortBy, sortType, clientMac);
      connections.value = response.data.data;
      totalConnections.value = response.data.total;
    } catch (error) {
      notificationsUtils.error();
    }
    loadingConnections.value = false;
  };

  return { connections, loadingConnections, getConnections, totalConnections };
};

export default useConnectionsReport;
