import type { backendInterface } from "../backend";

export const mockBackend: backendInterface = {
  getDailyMenu: async () => [
    { id: BigInt(0), name: "Bajra rotla", description: "Freshly made bajra (pearl millet) flatbread, stone-ground and handcrafted daily" },
    { id: BigInt(1), name: "Sev tameta", description: "Spicy tomato curry with crunchy sev — a Kathiyawadi classic" },
    { id: BigInt(2), name: "Ringan no olo", description: "Smoky roasted brinjal (eggplant) bharta with spices" },
    { id: BigInt(3), name: "Kadhi", description: "Tangy yogurt-based kadhi with village-style tempering" },
    { id: BigInt(4), name: "Chaas", description: "Refreshing spiced buttermilk — the soul of a Kathiyawadi meal" },
    { id: BigInt(5), name: "Gud & ghee", description: "Pure jaggery and clarified butter to finish the meal" },
  ],
  addMenuItem: async (_password, name, description) => ({
    __kind__: "ok",
    ok: { id: BigInt(6), name, description: description ?? undefined },
  }),
  updateMenuItem: async (_password, id, name, description) => ({
    __kind__: "ok",
    ok: { id, name, description: description ?? undefined },
  }),
  deleteMenuItem: async (_password, _id) => ({
    __kind__: "ok",
    ok: null,
  }),
  verifyPassword: async (_password) => true,
};
