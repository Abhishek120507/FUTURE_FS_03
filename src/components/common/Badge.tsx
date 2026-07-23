export default function Badge({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-ember px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-espresso-dark shadow-sm">
      {children}
    </span>
  );
}
