// SellerProfile: "Perfil da loja": como o brechó aparece para os clientes.
// O nome da loja é o próprio nome da conta (aparece no Header).

import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useStore } from "../contexts/StoreContext";
import Field from "../components/Field";
import SelectField from "../components/SelectField";
import { maskPhone, UFS } from "../utils/format";

const CATEGORIES = ["Roupas femininas", "Roupas masculinas", "Roupas infantis", "Calçados e acessórios", "Variadas"];

// Interruptor acessível: caixa de seleção com role="switch"
function Switch({ id, title, text, checked, onChange }) {
  return (
    <label htmlFor={id} className="switch-row">
      <span>
        <strong>{title}</strong>
        <small>{text}</small>
      </span>
      <input id={id} type="checkbox" role="switch" checked={checked} onChange={onChange} />
    </label>
  );
}

export default function SellerProfile() {
  const { user, updateProfile } = useAuth();
  const { profile, saveProfile } = useStore();

  const initial = { storeName: user.name, ...profile };
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const set = (k) => (e) => {
    const v = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm({ ...form, [k]: k === "phone" ? maskPhone(v) : v });
  };

  function handleSubmit(e) {
    e.preventDefault();
    const err = {};
    if (form.storeName.trim().length < 2) err.storeName = "Digite o nome da loja.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Digite um e-mail de contato válido.";
    if (form.phone && form.phone.replace(/\D/g, "").length < 10) err.phone = "Digite o telefone com DDD.";
    setErrors(err);
    setMessage("");
    if (Object.keys(err).length) return;

    const { storeName, ...rest } = form;
    saveProfile(rest);
    updateProfile({ name: storeName.trim() });
    setMessage("Alterações salvas!");
  }

  function handleCancel() {
    setForm(initial);
    setErrors({});
    setMessage("");
  }

  return (
    <div className="container">
      <h1>Perfil da loja</h1>
      <p className="sub">Personalize como seu brechó aparece para os clientes.</p>

      <section className="store-cover" aria-label="Capa da loja">
        <div>
          <h2>{form.storeName || "Nome da loja"}</h2>
          <p>Brechó em {form.city || "sua cidade"}, {form.state}</p>
        </div>
      </section>

      <form onSubmit={handleSubmit} noValidate>
        <section className="card" aria-labelledby="info-titulo">
          <h2 id="info-titulo">Informações da loja</h2>
          <Field id="s-nome" label="Nome do brechó" value={form.storeName}
            onChange={set("storeName")} error={errors.storeName} />
          <label htmlFor="s-sobre">Sobre o brechó</label>
          <textarea id="s-sobre" rows={3} value={form.about} onChange={set("about")} />
          <div className="grid cols-2">
            <SelectField id="s-cat" label="Categoria principal" value={form.category}
              onChange={set("category")} options={CATEGORIES} />
            <Field id="s-insta" label="Instagram" placeholder="@seubrecho" value={form.instagram} onChange={set("instagram")} />
          </div>
        </section>

        <section className="card" aria-labelledby="contato-titulo" style={{ marginTop: "1rem" }}>
          <h2 id="contato-titulo">Contato e localização</h2>
          <div className="grid cols-2">
            <Field id="s-email" label="E-mail" type="email" value={form.email}
              onChange={set("email")} error={errors.email} />
            <Field id="s-tel" label="Telefone / WhatsApp" type="tel" placeholder="(35) 00000-0000"
              value={form.phone} onChange={set("phone")} error={errors.phone} />
            <SelectField id="s-uf" label="Estado" value={form.state} onChange={set("state")} options={UFS} />
            <Field id="s-cidade" label="Cidade" value={form.city} onChange={set("city")} />
          </div>
        </section>

        <section className="card" aria-labelledby="pref-titulo" style={{ marginTop: "1rem" }}>
          <h2 id="pref-titulo">Preferências</h2>
          <Switch id="s-notif" title="Receber notificação de novos pedidos" text="Aviso por e-mail a cada compra"
            checked={form.notifyOrders} onChange={set("notifyOrders")} />
          <Switch id="s-vis" title="Loja visível para clientes" text="Desative para pausar sua vitrine"
            checked={form.visible} onChange={set("visible")} />
          <Switch id="s-camp" title="Participar de campanhas de doação" text="Apareça nas ações solidárias do Klozet"
            checked={form.joinCampaigns} onChange={set("joinCampaigns")} />
        </section>

        <p role="status" className={message ? "form-ok" : "sr-only"} style={{ marginTop: "1rem" }}>{message}</p>
        <div className="row" style={{ marginTop: "1rem" }}>
          <button type="submit" className="btn">Salvar alterações</button>
          <button type="button" className="btn outline" onClick={handleCancel}>Cancelar</button>
        </div>
      </form>
    </div>
  );
}
