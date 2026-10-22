/** The Ranakami wordmark, set live in Amaranth so it stays crisp at any size. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span className="text-[2.05rem] font-bold tracking-[-0.035em] text-plum lg:text-[2.35rem]">ranakami</span>
      <span className="-mt-0.5 flex items-center gap-1">
        <span aria-hidden className="h-[2px] flex-1 rounded-full bg-sage" />
        <span className="text-[0.75rem] font-bold text-sage italic">
          your path to wellness
        </span>
      </span>
    </span>
  );
}
