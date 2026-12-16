import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/dialog";
import Angkaku from "../_partials/screening-angkaku";
import type { LucideIcon } from "lucide-react";

export default function ScreeningAngkakuDialog({
  label,
  icon: Icon,
}: {
  label: string;
  icon: LucideIcon;
}) {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <button
            type="button"
            className="group flex min-h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-teal-600 bg-slate-50/80 px-4 text-sm font-semibold text-teal-800 transition-colors duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 sm:flex-none sm:px-5"
          />
        }
      >
          <Icon
            aria-hidden="true"
            className="size-4 text-teal-700 transition-transform duration-200 group-hover:scale-105"
          />
          <span>{label}</span>
      </DialogTrigger>
      <DialogContent className="md:max-w-3xl! max-h-[calc(100svh-100px)] overflow-auto">
        <DialogHeader>
            <h2 className="text-lg font-semibold leading-tight">Form Pantau Angkaku</h2>
        </DialogHeader>
        <Angkaku useStepper={false} redirectOnSubmit={false} />
      </DialogContent>
    </Dialog>
  );
}
