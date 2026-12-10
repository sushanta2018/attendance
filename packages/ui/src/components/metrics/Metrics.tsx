import { Card } from '../card/Card';
export function Metrics({
  items,
  eyebrow,
}: {
  eyebrow?: string;
  items: { label: string; value: string | number; detail: string }[];
}) {
  return (
    <div
      className={`mb-[22px] grid grid-cols-4 gap-[18px] max-lg:grid-cols-2 max-sm:gap-2.5 ${items.length === 3 ? 'lg:grid-cols-3' : ''}`}
    >
      {items.map((item) => (
        <Card key={item.label}>
          {eyebrow && <div className="text-[13px] text-muted">{eyebrow}</div>}
          <div className="my-3 text-[28px] font-bold">{item.value}</div>
          <strong className="text-xs">{item.label}</strong>
          <div className="mt-2 text-xs text-muted">{item.detail}</div>
        </Card>
      ))}
    </div>
  );
}
