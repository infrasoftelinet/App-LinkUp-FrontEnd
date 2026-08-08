import { AccessPointResponseGetAll } from "./../types/accessPoint";
import { ref, Ref } from "vue";
import AccessPointService from "../services/accessPointService";
import portalService from "../services/portalService";
import { AccessPoint } from "../types/accessPoint";
import notificationsUtils from "../utils/notificationsUtils";
import { AxiosResponse } from "axios";

const useAccessPoints = () => {
  const accessPoints: Ref<AccessPoint[]> = ref([]);
  const loadingAccessPoints = ref(false);
  const totalAccessPoint = ref(0);
  const pageAccessPoints = ref(1);
  const perPageAccessPoints = ref(10);

  const getAccessPoints = async (
    page = 1,
    perPage = 10,
    portalId: number | null = null,
    nameOrMac: string | null = null,
    isActiveFilter: boolean | null = null,
    companyId: number | null = null,
    locationId: number | null = null
  ) => {
    loadingAccessPoints.value = true;
    pageAccessPoints.value = page;
    perPageAccessPoints.value = perPage;
    let response: AxiosResponse<AccessPointResponseGetAll, any>;
    try {
      accessPoints.value = [];
      if (portalId) {
        response = await AccessPointService.getByPortalId(portalId);
      } else {
        response = await AccessPointService.getAll(
          pageAccessPoints.value,
          perPageAccessPoints.value,
          nameOrMac,
          isActiveFilter,
          companyId,
          locationId
        );
      }
      accessPoints.value = response.data.data;
      totalAccessPoint.value = response.data.total;
    } catch (error) {
      notificationsUtils.error();
    }
    loadingAccessPoints.value = false;
  };

  const getAccessPointByLocalityAndCaptivePortal = async (locationId: number, portalId: number) => {
    loadingAccessPoints.value = true;
    try {
      const response = await AccessPointService.getAllByLocalityAndCaptivePortal(portalId, locationId);
      accessPoints.value = response.data.data;
    } catch (error) {
      notificationsUtils.error();
    }
    loadingAccessPoints.value = false;
  }

  return {
    accessPoints,
    loadingAccessPoints,
    getAccessPoints,
    totalAccessPoint,
    pageAccessPoints,
    perPageAccessPoints,
    getAccessPointByLocalityAndCaptivePortal
  };
};

export default useAccessPoints;
