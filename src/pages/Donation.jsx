// Donation: campanhas de doação, resumo da pessoa e cadastro de peça
// para doar. O progresso de cada campanha soma as doações da pessoa.

import { useState } from "react";
import { campaigns } from "../data/mock";
import { useBuyer } from "../contexts/BuyerContext";
import Modal from "../components/Modal";
import CampaignIllustration from "../components/CampaignIllustration";
import Field from "../components/Field";
import { formatDate } from "../utils/format";

// Formulário de doação (estado próprio, como o CheckoutForm)
function DonateForm({ initialCampaign, activeCampaigns, onSubmit, onCancel }) {
  const [piece, setPiece] = useState("");
  const [campaign, setCampaign] = useState(initialCampaign);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (piece.trim().length < 2) return setError("Descreva a peça, por exemplo: Casaco de lã M.");
    onSubmit({ piece: piece.trim(), campaign });
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Field id="peca" label="Qual peça você quer doar?" placeholder="Ex: Casaco de lã M"
        value={piece} onChange={(e) => setPiece(e.target.value)} error={error} />
      <label htmlFor="campanha">Campanha</label>
      <select id="campanha" value={campaign} onChange={(e) => setCampaign(e.target.value)}>
        {activeCampaigns.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
      </select>
      <p className="field-hint">A gente cuida da coleta com um brechó parceiro perto de você.</p>
      <div className="row" style={{ marginTop: "1.2rem" }}>
        <button type="submit" className="btn">Cadastrar doação</button>
        <button type="button" className="btn outline" onClick={onCancel}>Cancelar</button>
      </div>
    </form>
  );
}

export default function Donation() {
  const { donations, addDonation } = useBuyer();
  const [modalCampaign, setModalCampaign] = useState(null); // nome da campanha ou null
  const [notify, setNotify] = useState([]);                 // ids com "avisar quando abrir"
  const [message, setMessage] = useState("");

  const active = campaigns.filter((c) => c.status === "ativa");
  const supported = new Set(donations.map((d) => d.campaign)).size;

  function collectedOf(c) {
    return c.collected + donations.filter((d) => d.campaign === c.name).length;
  }

  function handleDonate({ piece, campaign }) {
    addDonation({ id: Date.now(), piece, campaign, date: new Date().toISOString().slice(0, 10), status: "coleta" });
    setModalCampaign(null);
    setMessage(`Obrigada! "${piece}" foi cadastrada na campanha ${campaign}.`);
  }

  function toggleNotify(id) {
    setNotify((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
  }

  return (
    <div className="container">
      <h1>Doação</h1>
      <p className="sub">Dê um novo destino às peças que você não usa mais e apoie quem precisa.</p>

      <section className="banner">
        <div>
          <h2>Toda peça tem um próximo capítulo</h2>
          <p>Suas doações já ajudaram 340 famílias este ano. Continue fazendo a diferença.</p>
        </div>
        <CampaignIllustration />
      </section>

      <div className="grid cols-3 stats" role="list">
        <div className="card stat" role="listitem"><strong>{donations.length}</strong><span>Peças que você já doou</span></div>
        <div className="card stat" role="listitem"><strong>{supported}</strong><span>Campanhas que você apoia</span></div>
        <div className="card stat" role="listitem"><strong>340</strong><span>Famílias impactadas</span></div>
      </div>

      {/* Mensagem de sucesso (anunciada pelo leitor de tela) */}
      <p role="status" className={message ? "form-ok" : "sr-only"}>{message}</p>

      <h2 className="section-title">Campanhas</h2>
      <div className="grid cols-3">
        {campaigns.map((c) => {
          const done = collectedOf(c);
          const isActive = c.status === "ativa";
          return (
            <article key={c.id} className="card campaign">
              <div className="row between">
                <h3>{c.name}</h3>
                <span className={`tag ${isActive ? "ativo" : "reservado"}`}>{isActive ? "Ativa" : "Em breve"}</span>
              </div>
              <p className="sub">{c.description}</p>

              {isActive ? (
                <>
                  <progress value={done} max={c.goal} aria-label={`Progresso da campanha ${c.name}`} />
                  <p className="field-hint">Meta: {c.goal} peças • {done}/{c.goal}</p>
                  <button className="btn block" onClick={() => setModalCampaign(c.name)}>
                    Doar para essa campanha
                  </button>
                </>
              ) : (
                <>
                  <p className="field-hint">Início em {c.startsAt}</p>
                  <button className="btn outline block" aria-pressed={notify.includes(c.id)}
                    onClick={() => toggleNotify(c.id)}>
                    {notify.includes(c.id) ? "Aviso ativado ✓" : "Avisar quando abrir"}
                  </button>
                </>
              )}
            </article>
          );
        })}
      </div>

      <section className="card center specific">
        <h2>Quer doar uma peça específica?</h2>
        <p className="sub">Separe a roupa, escolha a campanha e a gente cuida da coleta com um brechó parceiro perto de você.</p>
        <button className="btn" onClick={() => setModalCampaign(active[0].name)}>Cadastrar peça para doação</button>
      </section>

      {donations.length > 0 && (
        <section>
          <h2 className="section-title">Minhas peças doadas</h2>
          <div className="card table-wrap">
            <table>
              <caption className="sr-only">Peças que você doou</caption>
              <thead><tr><th>Peça</th><th>Campanha</th><th>Data</th><th>Status</th></tr></thead>
              <tbody>
                {donations.map((d) => (
                  <tr key={d.id}>
                    <td>{d.piece}</td><td>{d.campaign}</td><td>{formatDate(d.date)}</td>
                    <td><span className={`tag ${d.status}`}>{d.status === "doada" ? "Doada" : "Aguardando coleta"}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {modalCampaign && (
        <Modal title="Cadastrar peça para doação" onClose={() => setModalCampaign(null)}>
          <DonateForm initialCampaign={modalCampaign} activeCampaigns={active}
            onSubmit={handleDonate} onCancel={() => setModalCampaign(null)} />
        </Modal>
      )}
    </div>
  );
}
