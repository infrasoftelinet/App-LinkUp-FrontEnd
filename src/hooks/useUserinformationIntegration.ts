import { ref, Ref } from "vue";
import integrationReportService from "../services/integrationReportService";
import { UserInformationResponse } from "../types/IntegrationReportTypes";
import notificationsUtils from "../utils/notificationsUtils";

const useUserInformationIntegration = () => {
  const userIntegration: Ref<UserInformationResponse | null> = ref(null);
  const loadingUserInformation = ref(false);

  const getUserInformation = async (dni: string, companyId: number) => {
    loadingUserInformation.value = true;
    try {
      const response = await integrationReportService.getUserInformationByDni(
        dni,
        companyId
      );
      userIntegration.value = response.data.data;
    } catch (error) {
      notificationsUtils.error();
    }
    loadingUserInformation.value = false;
  };

  return { userIntegration, loadingUserInformation, getUserInformation };
};

export default useUserInformationIntegration;
