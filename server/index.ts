import { capsule, endpoint, text } from "lakebed/server";

export default capsule({
  name: "solar-term",
  schema: {},
  queries: {},
  mutations: {},
  endpoints: {
    health: endpoint({ method: "GET", path: "/api/health" }, () => text("ok")),
  },
});
