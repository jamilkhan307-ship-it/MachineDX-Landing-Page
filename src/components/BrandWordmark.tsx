import { cn } from "@/lib/utils";
import logoSrc from "@/assets/logo_machinedx.png";

type BrandWordmarkProps = {
  className?: string;
  size?: "default" | "large";
};

const BrandWordmark = ({ className, size = "default" }: BrandWordmarkProps) => {
  const height = size === "large" ? "h-12" : "h-10";

  return (
    <img
      src={logoSrc}
      alt="MachineDX"
      className={cn(height, "w-auto object-contain", className)}
    />
  );
};

export default BrandWordmark;
