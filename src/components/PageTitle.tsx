export default function PageTitle({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-6xl px-5 pb-14 pt-16 md:pt-20">
        <p className="text-[15px] font-bold tracking-wide text-gold">{eyebrow}</p>
        <h1 className="mt-3 text-[36px] font-bold leading-tight text-brown md:text-[52px]">
          {title}
        </h1>
        {lead && (
          <p className="mt-5 max-w-3xl text-[18px] leading-8 text-muted md:text-[20px]">
            {lead}
          </p>
        )}
      </div>
    </section>
  );
}
