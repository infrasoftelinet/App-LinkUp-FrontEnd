import { ref, Ref } from "vue";
import RoleServices from "../services/roleServices";
import notificationsUtils from "../utils/notificationsUtils";

const useRoles = () => {
  const roles: Ref<string[]> = ref([]);
  const loadingRoles = ref(false);

  const getRoles = async () => {
    loadingRoles.value = true;
    try {
      const response = await RoleServices.getAll();
      roles.value = response.data.data;
    } catch (error) {
      notificationsUtils.error();
    }
    loadingRoles.value = false;
  };

  return { roles, loadingRoles, getRoles };
};

export default useRoles;
