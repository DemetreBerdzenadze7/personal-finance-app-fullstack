import { formatCurrency, formatShortCurrency } from "@/lib/format";

interface PotProgressProps {
  label: string;
  total: number;
  target: number;
  color: string;
  change?: number;
}

export default function PotProgress({
  label,
  total,
  target,
  color,
  change = 0,
}: PotProgressProps) {
  const newTotal = total + change;
  const percent = Number(((newTotal / target) * 100).toFixed(2));

  const barWidth = Math.min((Math.min(total, newTotal) / target) * 100, 100);
  const changeWidth = Math.min(
    (Math.abs(change) / target) * 100,
    100 - barWidth,
  );

  const changeColor = change > 0 ? "bg-green" : "bg-red";
  const changeText = change > 0 ? "text-green" : "text-red";

  return (
    <div className="flex h-pot-progress flex-col justify-center gap-s200">
      <div className="flex items-center justify-between gap-s150">
        <p className="text-grey-500">{label}</p>
        <p className="min-w-0 truncate text-preset-1">
          {formatCurrency(newTotal)}
        </p>
      </div>

      <div className="flex flex-col gap-s150">
        <div className="flex h-s100 gap-0.5 overflow-hidden rounded-sm bg-beige-100">
          <div
            className={change === 0 ? "rounded-sm" : ""}
            style={{ width: `${barWidth}%`, backgroundColor: color }}
          />
          {change !== 0 && (
            <div
              className={`rounded-r-sm ${changeColor}`}
              style={{ width: `${changeWidth}%` }}
            />
          )}
        </div>

        <div className="flex justify-between gap-s100 text-preset-5 text-grey-500">
          <p
            className={`text-preset-5-bold ${change === 0 ? "" : changeText}`}
          >
            {percent}%
          </p>
          <p>Target of {formatShortCurrency(target)}</p>
        </div>
      </div>
    </div>
  );
}
