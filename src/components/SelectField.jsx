// SelectField: lista de escolha com rótulo (irmão do Field).
// options pode ser ["P","M"] ou [{ value: "ativo", label: "Ativo" }].
export default function SelectField({ id, label, options, ...selectProps }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select id={id} {...selectProps}>
        {options.map((o) =>
          typeof o === "string" ? (
            <option key={o} value={o}>{o}</option>
          ) : (
            <option key={o.value} value={o.value}>{o.label}</option>
          )
        )}
      </select>
    </div>
  );
}
