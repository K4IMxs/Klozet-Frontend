// SellerCampaigns: o brechó participa de campanhas de doação e
// registra as peças que doou.

import { useState } from "react";
import { campaigns } from "../data/mock";
import { useStore } from "../contexts/StoreContext";
import Modal from "../components/Modal";
import SelectField from "../components/SelectField";
import CampaignIllustration from "../components/CampaignIllustration";
import { formatDate, STATUS_LABEL } from "../utils/format";

function DonatePieceForm({ products, joinedCampaigns, onSubmit, onCancel }) {
  const [productId, setProductId] = useState(String(products[0].id));
  const [campaign, setCampaign] = useState(joinedCampaigns[0].name);

  function handleSubmit(e) {
    e.preventDefault();
    const p = products.find((x) => String(x.id) === productId);
    onSubmit({ piece: `${p.name} ${p.size}`, campaign });
  }

  return (
    <form onSubmit={handleSubmit}>
      <SelectField id="d-peca" label="Peça" value={productId} onChange={(e) => setProductId(e.target.value)}
        options={products.map((p) => ({ value: String(p.id), label: `${p.name} ${p.size}` }))} />
      <SelectField id="d-camp" label="Campanha" value={campaign} onChange={(e) => setCampaign(e.target.value)}
        options={joinedCampaigns.map((c) => c.name)} />
      <div className="row" style={{ marginTop: "1.2rem" }}>
        <button type="submit" className="btn">Registrar doação</button>
        <button type="button" className="btn outline" onClick={onCancel}>Cancelar</button>
      </div>
    </form>
  );
}

export default function SellerCampaigns() {
  const { products, joined, donated, stats, toggleCampaign, addDonated } = useStore();
  const [donating, setDonating] = useState(false);
  const [notify, setNotify] = useState([]);
  const [message, setMessage] = useState("");

  const active = campaigns.filter((c) => c.status === "ativa");
  const joinedCampaigns = active.filter((c) => joined.includes(c.id));
  const donatable = products.filter((p) => p.status !== "esgotado");

  const collectedOf = (c) => c.collected + donated.filter((d) => d.campaign === c.name).length;
  const toggleNotify = (id) => setNotify((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  function handleDonate({ piece, campaign }) {
    addDonated({ piece, campaign, date: new Date().toISOString().slice(0, 10), status: "coleta" });
    setDonating(false);
    setMessage(`Doação de "${piece}" registrada na campanha ${campaign}.`);
  }

  return (
    <div className="container">
      <h1>Campanhas de doação</h1>
      <p className="sub">Inscreva seu brechó em campanhas solidárias do Klozet e dê um destino especial às peças paradas.</p>

      <section className="banner seller-campaign-banner">
        <div>
          <h2>Peças que aproximam pessoas</h2>
          <p>Participe de uma campanha e transforme peças paradas em novas oportunidades.</p>
        </div>
        <CampaignIllustration />
      </section>

      <div className="grid cols-3" role="list">
        <div className="card stat" role="listitem"><strong>{active.length}</strong><span>Campanhas ativas</span></div>
        <div className="card stat" role="listitem"><strong>{stats.donatedDone}</strong><span>Peças doadas</span></div>
        <div className="card stat" role="listitem"><strong>{stats.awaiting}</strong><span>Aguardando coleta</span></div>
      </div>

      <p role="status" className={message ? "form-ok" : "sr-only"} style={{ marginTop: "1rem" }}>{message}</p>

      <div className="row between section-title">
        <h2 style={{ margin: 0 }}>Campanhas disponíveis</h2>
        <button className="btn" disabled={!joinedCampaigns.length || !donatable.length} onClick={() => setDonating(true)}>
          Doar uma peça
        </button>
      </div>
      {!joinedCampaigns.length && <p className="field-hint">Participe de uma campanha para poder doar peças.</p>}

      <div className="grid cols-3" style={{ marginTop: "1rem" }}>
        {campaigns.map((c) => {
          const isActive = c.status === "ativa";
          const isIn = joined.includes(c.id);
          const done = collectedOf(c);
          return (
            <article key={c.id} className="card campaign">
              <div className="row between">
                <h3>{c.name}</h3>
                <span className={`tag ${isActive ? (isIn ? "ativo" : "enviado") : "reservado"}`}>
                  {isActive ? (isIn ? "Você participa" : "Ativa") : "Em breve"}
                </span>
              </div>
              <p className="sub">{c.description}</p>
              {isActive ? (
                <>
                  <progress value={done} max={c.goal} aria-label={`Progresso da campanha ${c.name}`} />
                  <p className="field-hint">Meta: {c.goal} peças • {done}/{c.goal}</p>
                  <button className={`btn block ${isIn ? "outline" : ""}`} onClick={() => toggleCampaign(c.id)}>
                    {isIn ? "Sair da campanha" : "Participar"}
                  </button>
                </>
              ) : (
                <>
                  <p className="field-hint">Início em {c.startsAt}</p>
                  <button className="btn outline block" aria-pressed={notify.includes(c.id)} onClick={() => toggleNotify(c.id)}>
                    {notify.includes(c.id) ? "Aviso ativado ✓" : "Avisar quando abrir"}
                  </button>
                </>
              )}
            </article>
          );
        })}
      </div>

      <h2 className="section-title">Minhas peças doadas</h2>
      <div className="card table-wrap">
        <table>
          <caption className="sr-only">Peças doadas pelo brechó</caption>
          <thead><tr><th>Peça</th><th>Campanha</th><th>Data</th><th>Status</th></tr></thead>
          <tbody>
            {donated.map((d) => (
              <tr key={d.id}>
                <td>{d.piece}</td><td>{d.campaign}</td><td>{formatDate(d.date)}</td>
                <td><span className={`tag ${d.status}`}>{STATUS_LABEL[d.status]}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {donating && (
        <Modal title="Doar uma peça" onClose={() => setDonating(false)}>
          <DonatePieceForm products={donatable} joinedCampaigns={joinedCampaigns}
            onSubmit={handleDonate} onCancel={() => setDonating(false)} />
        </Modal>
      )}
    </div>
  );
}
