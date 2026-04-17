export function Logo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const textSize =
    size === 'lg' ? 'text-3xl' : size === 'sm' ? 'text-lg' : 'text-xl';
  const chevSize =
    size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-sm' : 'text-base';
  return (
    <div className="inline-flex flex-col items-center leading-none select-none">
      <span className={`chevron-mark ${chevSize} -mb-1`}>^</span>
      <span className={`font-black tracking-tight text-alpine ${textSize}`}>
        APEX
      </span>
    </div>
  );
}
