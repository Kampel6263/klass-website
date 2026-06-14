interface Props {
  children: React.ReactNode;
}

export function SectionLabel({ children }: Props) {
  return (
    <span className="inline-block text-forest-600 text-sm font-bold uppercase tracking-widest mb-3">
      {children}
    </span>
  );
}
