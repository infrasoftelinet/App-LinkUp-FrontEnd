import { computed, Ref, ref, ComputedRef } from "vue";
import { defineStore } from "pinia";
import { OnlineUsers } from "../types/onlineUsers";

import moment from "moment";

const useOnlineUsersStore = defineStore("onlineUsers", () => {
  const getStorage = () => {
    const onlineUsers: OnlineUsers[] = JSON.parse(
      String(localStorage.getItem("onlineUsers"))
    );
    return onlineUsers;
  };

  const getOnlineUsers = (portalId: number): OnlineUsers | null => {
    const onlineUsers: OnlineUsers[] = getStorage();
    if (!onlineUsers) {
      return null;
    }

    const OnlineUsersByPortal = onlineUsers.find(
      (data) => data.portalId == portalId
    );

    if (OnlineUsersByPortal) {
      return { ...OnlineUsersByPortal };
    }

    return null;
  };

  const setOnlineUsersData = (total: number, portalId: number, platformId: number) => {
    const onlineUsers: OnlineUsers[] = getStorage();
    const date = moment().format("YYYY-MM-DD HH:mm:ss");
    if (!onlineUsers) {
      localStorage.setItem(
        "onlineUsers",
        JSON.stringify([
          {
            amount: total,
            date,
            portalId,
            platformId,
          },
        ])
      );
      return;
    }

    const index = onlineUsers.findIndex((data) => data.portalId == portalId);
    if (index >= 0) {
      onlineUsers[index] = {
        amount: total,
        date,
        portalId,
        platformId,
      };
      localStorage.setItem("onlineUsers", JSON.stringify(onlineUsers));
      return;
    }

    onlineUsers.push({
      amount: total,
      date,
      portalId,
      platformId,
    });
    localStorage.setItem("onlineUsers", JSON.stringify(onlineUsers));
  };

  return {
    getOnlineUsers,
    setOnlineUsersData,
  };
});

export default useOnlineUsersStore;
