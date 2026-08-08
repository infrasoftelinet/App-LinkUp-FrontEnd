import { ref, Ref } from "vue";
import DashboardService from "../services/dashboardService";
import notificationsUtils from "../utils/notificationsUtils";
import useOnlineUsersStore from "../stores/onlineUsersStore";
import moment from "moment";
import { MERAKI } from "../constants/platforms"

const useOnlineUsers = () => {
  const onlineUsers: Ref<number> = ref(0);
  const loadingOnlineUsers = ref(false);

  const getOnlineUsers = async (portalId: number) => {
    const { getOnlineUsers, setOnlineUsersData } = useOnlineUsersStore();
    const onlineUsersTotal = getOnlineUsers(portalId);
    loadingOnlineUsers.value = true;

    if (onlineUsersTotal) {
      const lastPortal = onlineUsersTotal.portalId;
      if (lastPortal == portalId && onlineUsersTotal.platformId == MERAKI) {
        const currentDate = moment();
        const dateRequest = moment(onlineUsersTotal.date);

        const diff = currentDate.diff(dateRequest, "minutes");
        if (diff < 10) {
          onlineUsers.value = onlineUsersTotal.amount;
          setTimeout(() => {
            loadingOnlineUsers.value = false;
          }, 2000);
          return;
        }
      }
    }

    try {
      const response = await DashboardService.getOnlineUsers(portalId);
      onlineUsers.value = response.data.data.count;
      setOnlineUsersData(onlineUsers.value, portalId, response.data.data.platformId);
    } catch (error: any) {
      notificationsUtils.error(String(error.response.data.error));
    }
    loadingOnlineUsers.value = false;
  };

  return {
    loadingOnlineUsers,
    getOnlineUsers,
    onlineUsers,
  };
};

export default useOnlineUsers;
