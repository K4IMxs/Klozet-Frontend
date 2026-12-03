// BuyerContext: os dados pessoais do COMPRADOR: peças salvas, pedidos
// feitos e peças doadas. Cada conta tem os seus (separados pelo e-mail),
// então quem entra com outra conta não vê os dados da anterior.
// Fica no localStorage até o backend existir.

import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

const BuyerContext = createContext(null);
const KEY = "klozet_buyer_data";
const EMPTY = { saved: [], orders: [], donations: [] };

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

export function BuyerProvider({ children }) {
  const { user } = useAuth();
  const [all, setAll] = useState(load); // { "email@x.com": { saved, orders, donations } }

  // Grava no navegador sempre que algo muda
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(all));
    } catch {
      /* sem armazenamento: segue funcionando */
    }
  }, [all]);

  const email = user?.email;
  const mine = (email && all[email]) || EMPTY; // dados de quem está logado

  // Aplica uma mudança só nos dados da conta atual
  function update(change) {
    if (!email) return;
    setAll((current) => ({ ...current, [email]: change(current[email] || EMPTY) }));
  }

  function toggleSaved(productId) {
    update((d) => ({
      ...d,
      saved: d.saved.includes(productId)
        ? d.saved.filter((id) => id !== productId)
        : [...d.saved, productId],
    }));
  }

  function addOrder(order) {
    update((d) => ({ ...d, orders: [order, ...d.orders] }));
  }

  function addDonation(donation) {
    update((d) => ({ ...d, donations: [donation, ...d.donations] }));
  }

  const value = { ...mine, toggleSaved, addOrder, addDonation };
  return <BuyerContext.Provider value={value}>{children}</BuyerContext.Provider>;
}

export function useBuyer() {
  const ctx = useContext(BuyerContext);
  if (!ctx) throw new Error("useBuyer precisa estar dentro de <BuyerProvider>");
  return ctx;
}
