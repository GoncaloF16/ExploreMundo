export default function Card({ title, desc, children }) {
  return (
    <div className="card-base flex flex-col overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 will-change-transform">
      {children && <div className="w-full h-48 overflow-hidden">{children}</div>}

      <div className="p-6 flex flex-col items-start gap-3">
        
        {title && (
          <h3 className="text-xl font-semibold text-foreground">
            {title}
          </h3>
        )}

        {desc && (
          <p className="text-muted-foreground leading-relaxed">
            {desc}
          </p>
        )}
      </div>
    </div>
  );
}
