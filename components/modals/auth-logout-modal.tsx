"use client";

import { useTransition } from "react";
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
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

export default function AuthLogoutModal() {
  const [pending, startTransition] = useTransition();

  // Server Action mencabut token di Laravel, menghapus cookie, lalu
  // mengalihkan ke /login. Jangan pakai window.location: token akan tetap
  // hidup di server sampai masa berlakunya habis.
  const handleLogout = () => {
    startTransition(() => {
      void logoutAction();
    });
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="default"
            className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white"
          />
        }
      >
        <LogOut aria-hidden="true" data-icon="inline-start" />
        <span className="hidden xl:inline">Keluar</span>
      </AlertDialogTrigger>
      <AlertDialogContent>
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
