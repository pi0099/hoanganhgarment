type MarketItem = {
  name: string;
  shortLabel: string;
  share: number;
};

type Props = {
  markets: MarketItem[];
};

const palette = ["#8fd4ec", "#a7a7a7", "#9bbb59", "#7b65a7", "#3289a3"];

export function ExportMarketChart({ markets }: Props) {
  const slices = markets
    .map((item, idx) => {
      const previous = markets.slice(0, idx).reduce((sum, entry) => sum + entry.share, 0);
      return `${palette[idx % palette.length]} ${previous}% ${previous + item.share}%`;
    })
    .join(", ");

  return (
    <div className="rounded-3xl border border-cyan-100/50 bg-white/95 p-6 shadow-xl shadow-cyan-900/20">
      <div className="mx-auto grid max-w-xl gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div
          className="relative mx-auto h-72 w-72 rounded-full shadow-[0_16px_35px_rgba(2,63,82,0.28)]"
          style={{ background: `conic-gradient(${slices})` }}
          aria-label="Export market distribution pie chart"
          role="img"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="rounded-full bg-white/12 px-3 py-1 text-center text-xs font-semibold uppercase tracking-[0.15em] text-white">
              Export Mix
            </div>
          </div>
        </div>
        <div className="space-y-3">
          {markets.map((market, idx) => (
            <div key={market.name} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3">
              <div className="flex items-center gap-2">
                <span
                  className="inline-block h-3 w-3 rounded-full"
                  style={{ backgroundColor: palette[idx % palette.length] }}
                />
                <span className="text-sm font-semibold text-slate-700">{market.shortLabel}</span>
              </div>
              <span className="text-sm font-bold text-slate-900">{market.share}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
