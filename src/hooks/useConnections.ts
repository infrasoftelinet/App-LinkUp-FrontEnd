import { ref, Ref } from "vue";
import ConnectionService from "../services/portalAccessService";
import { ConectionReport } from "../types/connectionType";
import { SortType } from "../types/pagination";
import notificationsUtils from "../utils/notificationsUtils";

const useConnections = () => {
  const connections: Ref<ConectionReport[]> = ref([]);
  const loadingConnections = ref(false);
  const totalConnections = ref(0);
  const pageConnections = ref(1);
  const perPageConnections = ref(10);
  const sortByConnections = ref("");
  const sortTypeConnections: Ref<SortType> = ref("asc");

  const getConnections = async (
    client: number,
    portal: number,
    accessPoint: number | null,
    initialDate: string | null = null,
    finalDate: string | null = null,
    page = 1,
    perPage = 10,
    locatilyId: number | null = null,
    sortBy: string = "",
    sortType: SortType = "asc",
    clientMac: string | undefined = undefined
  ) => {
    loadingConnections.value = true;
    try {
      const response = await ConnectionService.getConnections(
        client,
        portal,
        accessPoint,
        initialDate,
        finalDate,
        page,
        perPage,
        locatilyId,
        sortBy,
        sortType,
        clientMac
      );
      connections.value = response.data.data;
      totalConnections.value = response.data.total;
      pageConnections.value = page;
      perPageConnections.value = perPage;
      sortByConnections.value = sortBy;
      sortTypeConnections.value = sortType;
    } catch (error) {
      notificationsUtils.error();
    }
    loadingConnections.value = false;
  };

  return { connections, loadingConnections, getConnections, totalConnections, pageConnections, perPageConnections, sortByConnections, sortTypeConnections };
};

export default useConnections;
