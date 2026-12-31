"use client";

import { useTransition, type RefObject } from "react";
import { LogOut, ShieldAlert } from "lucide-react";
import { logoutAction } from "@/app/actions/auth";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function AuthLogoutModal({
  open,
  onOpenChange,
  finalFocus,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  finalFocus?: RefObject<HTMLElement | null>;
}) {
  const [pending, startTransition] = useTransition();

  // Server Action mencabut token di Laravel, menghapus cookie, lalu
  // mengalihkan ke /login. Jangan pakai window.location: token akan tetap
  // hidup di server sampai masa berlakunya habis.
  const handleLogout = () => {
    startTransition(async () => {
      await logoutAction();
    });
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent finalFocus={finalFocus}>
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-amber-50 text-amber-700">
            <ShieldAlert aria-hidden="true" />
          </AlertDialogMedia>
          <AlertDialogTitle>Keluar dari Ben-SIP?</AlertDialogTitle>
          <AlertDialogDescription>
            Anda akan diarahkan ke halaman login. Pastikan semua aktivitas yang
            sedang dikerjakan sudah selesai.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Batal</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={handleLogout}
            disabled={pending}
          >
            <LogOut aria-hidden="true" data-icon="inline-start" />
            {pending ? "Keluar…" : "Keluar"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
