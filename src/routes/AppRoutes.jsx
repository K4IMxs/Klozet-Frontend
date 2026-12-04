// AppRoutes final: todas as telas do projeto.
import { Routes, Route } from "react-router-dom";
import PrivateRoute from "../guards/PrivateRoute";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import RecoverPassword from "../pages/RecoverPassword";
import ResetPassword from "../pages/ResetPassword";
import NotFound from "../pages/NotFound";
import Marketplace from "../pages/Marketplace";
import Saved from "../pages/Saved";
import Cart from "../pages/Cart";
import Donation from "../pages/Donation";
import BuyerProfile from "../pages/BuyerProfile";
import SellerDashboard from "../pages/SellerDashboard";
import SellerProducts from "../pages/SellerProducts";
import SellerOrders from "../pages/SellerOrders";
import SellerCampaigns from "../pages/SellerCampaigns";
import SellerProfile from "../pages/SellerProfile";
import PublicShopProfile from "../pages/PublicShopProfile";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Públicas */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Register />} />
      <Route path="/recuperar-senha" element={<RecoverPassword />} />
      <Route path="/redefinir-senha" element={<ResetPassword />} />
      <Route path="/lojas/:sellerId" element={<PublicShopProfile />} />

      {/* Só comprador logado */}
      <Route element={<PrivateRoute role="buyer" />}>
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/salvos" element={<Saved />} />
        <Route path="/doacao" element={<Donation />} />
        <Route path="/carrinho" element={<Cart />} />
        <Route path="/perfil" element={<BuyerProfile />} />
      </Route>

      {/* Só brechó logado */}
      <Route element={<PrivateRoute role="seller" />}>
        <Route path="/painel" element={<SellerDashboard />} />
        <Route path="/painel/produtos" element={<SellerProducts />} />
        <Route path="/painel/pedidos" element={<SellerOrders />} />
        <Route path="/painel/campanhas" element={<SellerCampaigns />} />
        <Route path="/painel/loja" element={<SellerProfile />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}