export default function DestinationCard({ image, name }) {
  return (
    <div className="relative h-48 rounded-2xl overflow-hidden shadow-md hover:shadow-lg hover:-translate-y-1 transform transition duration-300">
      <img
        src={image}
        alt={name}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent flex items-end justify-start p-4 text-white font-semibold text-lg tracking-tight">
        {name}
      </div>
    </div>
  );
}
