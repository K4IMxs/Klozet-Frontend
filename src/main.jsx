// Porta de entrada final: agora com StoreProvider (dados do brechó) e seller.css.
// Ordem: tudo que usa o login fica DENTRO do AuthProvider.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import "./components/components.css";
import "./pages/pages.css";
import "./pages/shop.css";
import "./pages/seller.css";
import App from "./App.jsx";
import { AuthProvider } from "./contexts/AuthContext";
import { CartProvider } from "./contexts/CartContext";
import { BuyerProvider } from "./contexts/BuyerContext";
import { StoreProvider } from "./contexts/StoreContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <BuyerProvider>
          <StoreProvider>
            <CartProvider>
              <App />
            </CartProvider>
          </StoreProvider>
        </BuyerProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
