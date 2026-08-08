import { defineConfig } from "vite";
// @ts-ignore
import { hash } from "./src/utils/functions";
import vue from "@vitejs/plugin-vue";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  build: {
    rollupOptions: {
      // https://rollupjs.org/guide/en/#outputmanualchunks
      output: {
        entryFileNames: `[name]${hash}.js`,
        chunkFileNames: `[name]${hash}.js`,
        assetFileNames: `[name]${hash}.[ext]`,
        manualChunks: {
          "view-portal": ["./src/views/public/ViewPortal.vue"],
          login: ["./src/views/auth/Login.vue"],
          dashboard: [
            "./src/views/admin/Dashboard.vue",
            "./src/views/admin/dashboard/AdminGeneralCounter.vue",
            "./src/views/admin/dashboard/ClientCounters.vue",
            "./src/views/admin/dashboard/GraphByHours.vue",
            "./src/views/admin/dashboard/GraphConnectionsByDate.vue",
            "./src/views/admin/dashboard/GraphTechnologies.vue",
          ],
          accesspoint: [
            "./src/views/admin/accessPoint/ListAccessPoints.vue",
            "./src/views/admin/accessPoint/FormAccessPoint.vue",
          ],
          companies: [
            "./src/views/admin/companies/ListCompanies.vue",
            "./src/views/admin/companies/FormCompany.vue",
          ],
          locations: [
            "./src/views/admin/locations/ListLocations.vue",
            "./src/views/admin/locations/FormLocation.vue",
          ],          
          policies: ["./src/views/admin/companies/EditPolicyAndPrivacy.vue"],
          portals: [
            "./src/views/admin/portals/ListPortals.vue",
            "./src/views/admin/portals/CreatePortal.vue",
            "./src/views/admin/portals/EditPortal.vue",
            "./src/views/admin/portals/FormAddField.vue",
            "./src/views/admin/portals/FormPortal.vue",
            "./src/views/admin/portals/TableFields.vue",
            "./src/views/admin/linkPages/createLinkPage.vue",
            "./src/views/admin/linkPages/editLinkPage.vue",
            "./src/views/admin/linkPages/formLinkPage.vue",
          ],
          connections: [
            "./src/views/admin/connections/ListConnections.vue",
            "./src/views/admin/connections/StatisticByField.vue",
          ],
        },
      },
    },
  },
});
