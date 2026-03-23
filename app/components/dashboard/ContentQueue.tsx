const queueColumns = ["Drafts", "Approved", "Published"];

export default function ContentQueue() {
  return (
    <section className="rounded-[28px] border border-white/10 bg-[rgba(10,18,32,0.82)] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.4)] backdrop-blur sm:p-6">
      <div className="flex flex-col gap-2 border-b border-white/10 pb-5">
        <p className="text-xs uppercase tracking-[0.4em] text-[#00D4FF]">
          System Output
        </p>
        <h2 className="text-2xl font-semibold text-white">Content Queue</h2>
        <p className="text-sm leading-6 text-slate-400">
          The output lane for content moving from generated drafts into approval
          and publication.
        </p>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {queueColumns.map((column) => (
          <div
            key={column}
            className="rounded-[24px] border border-white/10 bg-[#0F182A]/92 p-5 shadow-[0_18px_45px_rgba(0,0,0,0.28)]"
          >
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-white">
              {column}
            </p>
            <div className="mt-4 flex min-h-[150px] items-center justify-center rounded-[20px] border border-dashed border-[#00D4FF]/22 bg-[#0B1221] px-4 text-center text-sm text-slate-500">
              No items yet
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
