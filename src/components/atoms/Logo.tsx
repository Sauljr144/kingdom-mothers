import Image from "next/image";

export function Logo({ className = "size-16" }: { className?: string }) {
  return (
    <Image
      src="/images/brand/logo.png"
      alt=""
      width={83}
      height={83}
      className={className}
    />
  );
}
