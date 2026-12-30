// The one way short facts are listed on this site: label left, answer right,
// a thin line between rows. `rows` is a list of [label, answer].
const FactList = ({ rows, className = '' }) => (
  <dl className={`border-t border-line ${className}`}>
    {rows.map(([label, answer]) => (
      <div key={label} className="grid grid-cols-[6.5rem_1fr] items-baseline gap-(--gap) border-b border-line py-4 lg:grid-cols-3">
        <dt className="text-soft">{label}</dt>
        <dd className="text-balance font-medium leading-snug tabular-nums lg:col-span-2 lg:text-lg">{answer}</dd>
      </div>
    ))}
  </dl>
);

export default FactList;
