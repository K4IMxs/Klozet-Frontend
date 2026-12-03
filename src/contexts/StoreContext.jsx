// StoreContext: os dados do BRECHÓ: produtos, pedidos, campanhas e perfil
// da loja. É o equivalente do BuyerContext, só que para quem vende.
// Quando o backend ficar pronto, é AQUI que trocamos por chamadas à API.

import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import { products as mockProducts } from "../data/mock";
import { daysAgo } from "../utils/format";

const StoreContext = createContext(null);
const KEY = "klozet_store_data";

// Dados iniciais de um brechó novo, para as telas não nascerem vazias
function makeSeed(user) {
  return {
    products: mockProducts.slice(0, 5).map((p) => ({ ...p, shop: user.name })),
    orders: [
      { id: "34567", customer: "Ana Maria",    item: "Vestido Floral M", date: daysAgo(2),  total: 70.99, status: "pendente",  address: "Rua das Flores, 120, Pouso Alegre, MG" },
      { id: "12345", customer: "Júlia Santos", item: "Jaqueta Jeans P",  date: daysAgo(9),  total: 40.94, status: "enviado",   address: "Av. Brasil, 45, Pouso Alegre, MG" },
      { id: "51186", customer: "Sara Martins", item: "Jaqueta Jeans P",  date: daysAgo(18), total: 40.94, status: "entregue",  address: "Rua Minas Gerais, 300, Itajubá, MG" },
      { id: "90908", customer: "Júlio Cesar",  item: "Camisa Social G",  date: daysAgo(40), total: 49.0,  status: "cancelado", address: "Rua do Comércio, 10, Pouso Alegre, MG" },
    ],
    joined: [1], // ids das campanhas em que o brechó participa
    donated: [
      { id: 1, piece: "Casaco de lã M",  campaign: "Inverno Solidário", date: daysAgo(8), status: "doada" },
      { id: 2, piece: "Cachecol tricô",  campaign: "Inverno Solidário", date: daysAgo(8), status: "doada" },
      { id: 3, piece: "Blusa moletom G", campaign: "Inverno Solidário", date: daysAgo(8), status: "coleta" },
    ],
    profile: {
      about: "Peças selecionadas com carinho, do vintage ao contemporâneo. Moda circular com preço justo.",
      category: "Roupas femininas",
      instagram: "@seubrecho",
      email: user.email,
      phone: user.phone || "",
      state: "MG",
      city: "Pouso Alegre",
      notifyOrders: true,
      visible: true,
      joinCampaigns: true,
    },
  };
}

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

export function StoreProvider({ children }) {
  const { user } = useAuth();
  const [all, setAll] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(all));
    } catch {
      /* ignora */
    }
  }, [all]);

  const email = user?.email;
  const mine = user ? all[email] || makeSeed(user) : null;

  // Aplica uma mudança só nos dados deste brechó
  function update(change) {
    if (!user) return;
    setAll((cur) => ({ ...cur, [email]: change(cur[email] || makeSeed(user)) }));
  }

  const addProduct = (p) => update((d) => ({ ...d, products: [{ ...p, id: Date.now() }, ...d.products] }));
  const updateProduct = (id, changes) =>
    update((d) => ({ ...d, products: d.products.map((p) => (p.id === id ? { ...p, ...changes } : p)) }));
  const removeProduct = (id) => update((d) => ({ ...d, products: d.products.filter((p) => p.id !== id) }));

  const setOrderStatus = (id, status) =>
    update((d) => ({ ...d, orders: d.orders.map((o) => (o.id === id ? { ...o, status } : o)) }));

  const toggleCampaign = (id) =>
    update((d) => ({
      ...d,
      joined: d.joined.includes(id) ? d.joined.filter((c) => c !== id) : [...d.joined, id],
    }));
  const addDonated = (item) => update((d) => ({ ...d, donated: [{ ...item, id: Date.now() }, ...d.donated] }));

  const saveProfile = (profile) => update((d) => ({ ...d, profile: { ...d.profile, ...profile } }));

  // Números do painel, calculados de verdade
  let stats = null;
  if (mine) {
    const monthStart = daysAgo(30);
    stats = {
      active: mine.products.filter((p) => p.status === "ativo").length,
      pending: mine.orders.filter((o) => o.status === "pendente").length,
      shipped: mine.orders.filter((o) => o.status === "enviado").length,
      delivered: mine.orders.filter((o) => o.status === "entregue").length,
      monthSales: mine.orders
        .filter((o) => o.status !== "cancelado" && o.date >= monthStart)
        .reduce((sum, o) => sum + o.total, 0),
      donatedDone: mine.donated.filter((d) => d.status === "doada").length,
      awaiting: mine.donated.filter((d) => d.status === "coleta").length,
    };
  }

  const value = {
    ...(mine || {}), stats,
    addProduct, updateProduct, removeProduct, setOrderStatus,
    toggleCampaign, addDonated, saveProfile,
  };
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore precisa estar dentro de <StoreProvider>");
  return ctx;
}
