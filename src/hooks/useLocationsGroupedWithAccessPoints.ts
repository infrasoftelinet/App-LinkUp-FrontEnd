import { ref, Ref } from "vue";
import locationServices from "../services/locationServices";
import { LocationGroupedWithAccessPoints } from "../types/locationTypes";
import notificationsUtils from "../utils/notificationsUtils";

const useLocationGroupedWithAccessPoints = () => {
  const locationsGrouped: Ref<LocationGroupedWithAccessPoints[]> = ref([]);
  const loadingLocationsGrouped = ref(false);
  const totalLocationsGrouped = ref(0);
  const pageNumberLocationsGrouped: Ref<number> = ref(1);
  const pageSizeLocationGrouped: Ref<number> = ref(10);

  const getLocationsGroupedWithAccessPoint = async (
    companyId: number,
    page: number = 1,
    perPage: number = 10000
  ) => {
    loadingLocationsGrouped.value = true;
    try {
      locationsGrouped.value = [];
      const response = await locationServices.getLocalitiesGroupedWithAccessPoints(
        companyId,
        page,
        perPage,
        true
      );
      locationsGrouped.value = response.data.data;
      totalLocationsGrouped.value = response.data.total;
      pageNumberLocationsGrouped.value = page;
      pageSizeLocationGrouped.value = perPage;
    } catch (error) {
      notificationsUtils.error("Error al obtener las localidades.");
    }
    loadingLocationsGrouped.value = false;
  };

  return {
    locationsGrouped,
    loadingLocationsGrouped,
    getLocationsGroupedWithAccessPoint,
    totalLocationsGrouped,
    pageNumberLocationsGrouped,
    pageSizeLocationGrouped,
  };
};

export default useLocationGroupedWithAccessPoints;
