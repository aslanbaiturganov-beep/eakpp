import logoAsset from "@/assets/eakpp-logo.png.asset.json";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <img
        src={logoAsset.url}
        alt="ЕАКПП"
        width={40}
        height={40}
        className="h-10 w-10 object-contain"
      />
      <div className="leading-tight">
        <div className="text-lg font-semibold tracking-tight text-foreground">ЕАКПП</div>
        <div className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          Ассоциация КПТ
        </div>
      </div>
    </div>
  );
}
