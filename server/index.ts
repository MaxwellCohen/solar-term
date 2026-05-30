import { capsule, endpoint, text } from "lakebed/server";
import { pwaEndpoints } from "./pwa";

export default capsule({
  name: "solar-term",
  schema: {},
  queries: {},
  mutations: {},
  endpoints: {
    health: endpoint({ method: "GET", path: "/api/health" }, () => text("ok")),
    ...pwaEndpoints,
  },
});
