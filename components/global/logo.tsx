export function RegencyLogo({ className } : { className? : string }) {
  return (
    <img
      src="/Lambang_Kabupaten_Gresik.webp"
      alt="Lambang Kabupaten Gresik"
      className={`h-14 w-14 rounded-[14px] bg-(--color-surface-raised) object-contain p-2 md:h-16 md:w-16 ` + className}
    />
  );
}

export function HospitalLogo({ className } : { className? : string }) {
  return (
    <img
      src="/Lambang_Puskesmas.webp"
      alt="Lambang Puskesmas"
      className={`h-14 w-14 rounded-[14px] bg-(--color-surface-raised) object-contain p-2 md:h-16 md:w-16 ` + className}
    />
  );
}

export function BensipLogo({ className } : { className? : string }) {
  return (
    <img
      src="/Lambang_App.webp"
      alt="Lambang App"
      className={`h-14 w-14 rounded-[14px] bg-(--color-surface-raised) object-contain p-2 md:h-16 md:w-16 ` + className}
    />
  );
}