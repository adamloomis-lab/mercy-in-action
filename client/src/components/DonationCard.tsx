export default function DonationCard({
  title,
  description,
  image,
  donateLink,
  buttonLabel = "Donate Now",
}: {
  title: string;
  description: string;
  image: string;
  donateLink: string;
  buttonLabel?: string;
}) {
  return (
    <div className="flex flex-col bg-white rounded-lg overflow-hidden shadow-sm border border-[#E5E2DD]">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>
      <div className="flex flex-col flex-1 p-6">
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="mt-2 text-[#555] flex-1 leading-relaxed">{description}</p>
        <a
          href={donateLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold mt-5 self-start"
        >
          {buttonLabel}
        </a>
      </div>
    </div>
  );
}
