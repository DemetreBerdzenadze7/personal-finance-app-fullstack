interface ColorItemProps {
  label: string;
  value: string;
  color: string;
}

export default function ColorItem({ label, value, color }: ColorItemProps) {
  return (
    <li className="flex min-w-0 gap-s200">
      <span
        aria-hidden="true"
        className="w-s50 shrink-0 rounded-control"
        style={{ backgroundColor: color }}
      />
      <div className="flex min-w-0 flex-col gap-s50">
        <span className="truncate text-preset-5 text-grey-500">{label}</span>
        <span className="text-preset-4-bold">{value}</span>
      </div>
    </li>
  );
}
