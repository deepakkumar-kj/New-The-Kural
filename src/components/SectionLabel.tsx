const SectionLabel = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`font-mono text-[10px] tracking-[2.5px] uppercase text-amber mb-3.5 ${className}`}>
    {children}
  </div>
);

export default SectionLabel;
