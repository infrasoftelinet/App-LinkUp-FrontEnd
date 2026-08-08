import { ref, Ref } from "vue";
import {
  ConnectionsWithPurchasesReport,
  ConnectionPurchase,
} from "../types/IntegrationReportTypes";
import notificationsUtils from "../utils/notificationsUtils";
import integrationReportService from "../services/integrationReportService";
import moment from "moment";

const useConnectionsAndPurchaseIntegrationReport = () => {
  const connectionsAndPurchases: Ref<ConnectionsWithPurchasesReport[]> = ref(
    []
  );
  const loadingconnectionsAndPurchases = ref(false);
  const totalconnectionsAndPurchases = ref(0);

  const getConnectionsAndPurchases = async (
    client: number,
    portal: number,
    initialDate: string,
    finalDate: string,
    page = 1,
    perPage = 10,
    accessPoint: number | null = null,
    portalDurationMinutes = 60
  ) => {
    loadingconnectionsAndPurchases.value = true;
    try {
      const response = await integrationReportService.getIntegrationreport(
        client,
        portal,
        initialDate,
        finalDate,
        page,
        perPage,
        accessPoint
      );
      connectionsAndPurchases.value = response.data.data;
      totalconnectionsAndPurchases.value = response.data.total;

      // create detail connection with purchase
      const purchasesAdded: number[] = [];
      connectionsAndPurchases.value.forEach((item) => {
        item.connectionAndPurchases = [];
        item.connections.forEach((connection) => {
          const connectionPurchaseItem: ConnectionPurchase = {
            accessPoint: "", // connection.accessPoint,
            connectionDate: moment(connection.connectionDate).format('YYYY-MM-DD HH:mm:ss'),
            purchases: [],
          };

          // find purchase into connection <= portalDurationMinutes
          item.purchases.find((purchase, indexPurchase) => {
            const purchaseDate = moment(purchase.date);
            // parse connection date '2023-06-07T14:45:00.22' => 'YYYY-MM-DDTH:m:s'
            const connectionDate = moment(connection.connectionDate);
            // calculate difference between purchase and connection
            const minutes = Math.abs(purchaseDate.diff(connectionDate, 'minutes'));
            // if difference is less than portalDurationMinutes add purchases from connection
            if (minutes <= portalDurationMinutes) {
              connectionPurchaseItem.purchases.push({
                date: purchaseDate.format("YYYY-MM-DD HH:mm:ss"),
                location: purchase.location,
              });
              // add purchases to purchasesAdded
              purchasesAdded.push(indexPurchase);
            }
          });

          // add connectionPurchaseItem to connectionAndPurchases
          item.connectionAndPurchases.push(connectionPurchaseItem);
        });

        // filter purchases not added from item.purchases
        const purchasesNotAdded = item.purchases.filter(
          (purchase, indexPurchase) => {
            return !purchasesAdded.includes(indexPurchase);
          }
        );
        // add purchasesNotAdded to item.connectionAndPurchases
        purchasesNotAdded.forEach((purchase) => {
          const purchaseDate = moment(purchase.date);
;
          item.connectionAndPurchases.push({
            accessPoint: "",
            connectionDate: "",
            purchases: [
              {
                date: purchaseDate.format("YYYY-MM-DD HH:mm:ss"),
                location: purchase.location,
              },
            ],
          });
        });
      });
    } catch (error) {
      notificationsUtils.error();
    }
    loadingconnectionsAndPurchases.value = false;
  };

  return {
    connectionsAndPurchases,
    loadingconnectionsAndPurchases,
    getConnectionsAndPurchases,
    totalconnectionsAndPurchases,
  };
};

export default useConnectionsAndPurchaseIntegrationReport;
