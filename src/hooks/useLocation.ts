import { ref, Ref } from "vue";
import locationServices from "../services/locationServices";
import { Location } from "../types/locationTypes";
import notificationsUtils from "../utils/notificationsUtils";

const useLocation = () => {
  const locations: Ref<Location[]> = ref([]);
  const loadingLocations = ref(false);
  const totalLocations = ref(0);
  const pageNumber: Ref<number> = ref(1);
  const pageSize: Ref<number> = ref(10);

  const getLocations = async (
    companyId: number | undefined = undefined,
    page: number = 1,
    perPage: number = 10000,
    platformId: number | undefined = undefined
  ) => {
    loadingLocations.value = true;
    try {
      const response = await locationServices.locations(
        companyId,
        page,
        perPage,
        platformId
      );
      locations.value = response.data.data;
      totalLocations.value = response.data.total;
      pageNumber.value = page;
      pageSize.value = perPage;
    } catch (error) {
      notificationsUtils.error("Error al obtener las localidades.");
    }
    loadingLocations.value = false;
  };

  return {
    locations,
    loadingLocations,
    getLocations,
    totalLocations,
    pageNumber,
    pageSize,
  };
};

export default useLocation;
