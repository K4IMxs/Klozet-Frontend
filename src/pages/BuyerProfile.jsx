// BuyerProfile: o perfil do comprador: cartão-resumo, formulário de dados
// pessoais/entrega e histórico de pedidos.

import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useBuyer } from "../contexts/BuyerContext";
import Field from "../components/Field";
import SelectField from "../components/SelectField";
import { resizeImageToSquare } from "../utils/image";
import { formatDate, formatPrice, getInitials, maskPhone, STATUS_LABEL, UFS } from "../utils/format";

const SIZES = ["PP", "P", "M", "G", "GG"];

export default function BuyerProfile() {
  const { user, updateProfile } = useAuth();
  const { orders, saved, donations } = useBuyer();

  const [form, setForm] = useState({
    name: user.name || "",
    phone: user.phone || "",
    city: user.city || "",
    state: user.state || "MG",
    address: user.address || "",
    size: user.size || "M",
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [saveError, setSaveError] = useState("");
  const fileRef = useRef(null); // aponta para o <input type="file"> escondido
  const [photoMsg, setPhotoMsg] = useState({ text: "", error: false });

  const set = (field) => (e) =>
    setForm({ ...form, [field]: field === "phone" ? maskPhone(e.target.value) : e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    const err = {};
    if (form.name.trim().length < 2) err.name = "Digite um nome com pelo menos 2 letras.";
    if (form.phone && form.phone.replace(/\D/g, "").length < 10) err.phone = "Digite o telefone com DDD.";
    setErrors(err);
    setMessage("");
    setSaveError("");
    if (Object.keys(err).length) return;
    try {
      await updateProfile({ ...form, name: form.name.trim() });
      setMessage("Perfil salvo com sucesso!");
    } catch (error) {
      setSaveError(error.message || "Não foi possível salvar o perfil.");
    }
  }

  // Escolheu uma foto: valida, reduz e salva no perfil na hora
  async function handlePhoto(e) {
    const file = e.target.files?.[0];
    e.target.value = ""; // permite escolher o mesmo arquivo de novo depois
    if (!file) return;
    if (!file.type.startsWith("image/"))
      return setPhotoMsg({ text: "Escolha um arquivo de imagem (JPG, PNG...).", error: true });
    if (file.size > 5 * 1024 * 1024)
      return setPhotoMsg({ text: "A imagem é muito grande. Use uma de até 5 MB.", error: true });
    try {
      const photo = await resizeImageToSquare(file);
      await updateProfile({ photo });
      setPhotoMsg({ text: "Foto atualizada!", error: false });
    } catch (error) {
      setPhotoMsg({
        text: error.message || "Não foi possível atualizar essa imagem. Tente outra.",
        error: true,
      });
    }
  }

  async function removePhoto() {
    try {
      await updateProfile({ photo: "" });
      setPhotoMsg({ text: "Foto removida.", error: false });
    } catch (error) {
      setPhotoMsg({ text: error.message || "Não foi possível remover a foto.", error: true });
    }
  }

  return (
    <div className="container">
      <h1>Meu perfil</h1>
      <p className="sub">Seus dados, seu endereço de entrega e o histórico de pedidos.</p>

      <div className="profile-layout">
        {/* Cartão-resumo */}
        <aside className="card profile-card">
          {user.photo ? (
            <img src={user.photo} alt={`Foto de perfil de ${user.name}`} className="avatar big avatar-img" />
          ) : (
            <span className="avatar big" aria-hidden="true">{getInitials(user.name)}</span>
          )}

          <div className="photo-actions">
            <button type="button" className="btn outline small" onClick={() => fileRef.current.click()}>
              {user.photo ? "Trocar foto" : "Adicionar foto"}
            </button>
            {user.photo && (
              <button type="button" className="btn outline small" onClick={removePhoto}>Remover foto</button>
            )}
            <input ref={fileRef} type="file" accept="image/*" hidden onChange={handlePhoto} />
          </div>
          <p role="status" className={photoMsg.text ? (photoMsg.error ? "field-error" : "field-hint") : "sr-only"}>
            {photoMsg.text}
          </p>

          <h2>{user.name}</h2>
          <p className="sub">{user.email}</p>
          {user.city && <p className="sub">{user.city}{user.state ? `, ${user.state}` : ""}</p>}
          <dl className="mini-stats">
            <div><dt>Pedidos</dt><dd>{orders.length}</dd></div>
            <div><dt>Salvos</dt><dd>{saved.length}</dd></div>
            <div><dt>Doadas</dt><dd>{donations.length}</dd></div>
          </dl>
        </aside>

        {/* Formulário */}
        <section className="card" aria-labelledby="dados-titulo">
          <h2 id="dados-titulo">Dados pessoais</h2>
          <form onSubmit={handleSubmit} noValidate>
            <Field id="nome" label="Nome" autoComplete="name" value={form.name}
              onChange={set("name")} error={errors.name} />
            <Field id="email" label="E-mail" type="email" value={user.email} readOnly
              hint="O e-mail não pode ser alterado por aqui." />
            <Field id="telefone" label="Telefone" type="tel" autoComplete="tel"
              placeholder="(35) 99910-1653" value={form.phone} onChange={set("phone")} error={errors.phone} />

            <div className="grid cols-2">
              <Field id="cidade" label="Cidade" autoComplete="address-level2" value={form.city} onChange={set("city")} />
              <SelectField id="estado" label="Estado" value={form.state} onChange={set("state")} options={UFS} />
            </div>

            <Field id="endereco" label="Endereço de entrega" autoComplete="street-address"
              placeholder="Rua, número e bairro" value={form.address} onChange={set("address")} />
            <SelectField id="tamanho" label="Tamanho preferido" value={form.size}
              onChange={set("size")} options={SIZES} />

            <p role={saveError ? "alert" : "status"}
              className={saveError ? "form-alert" : message ? "form-ok" : "sr-only"}
              style={{ marginTop: "1rem" }}>{saveError || message}</p>
            <button type="submit" className="btn" style={{ marginTop: "1rem" }}>Salvar perfil</button>
          </form>
        </section>
      </div>

      {/* Histórico */}
      <h2 className="section-title">Meus pedidos</h2>
      {orders.length === 0 ? (
        <div className="card center">
          <p className="sub">Você ainda não fez nenhum pedido.</p>
          <Link to="/marketplace" className="btn">Ir para o marketplace</Link>
        </div>
      ) : (
        <div className="card table-wrap">
          <table>
            <caption className="sr-only">Histórico de pedidos</caption>
            <thead>
              <tr><th>Pedido</th><th>Peças</th><th>Data</th><th>Total</th><th>Status</th></tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>#{o.id}</td>
                  <td>{o.items.map((i) => `${i.name} ${i.size}`).join(", ")}</td>
                  <td>{formatDate(o.date)}</td>
                  <td>{formatPrice(o.total)}</td>
                  <td><span className={`tag ${o.status}`}>{STATUS_LABEL[o.status]}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}