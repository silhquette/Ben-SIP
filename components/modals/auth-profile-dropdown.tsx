"use client"

import { useRef, useState } from "react"
import { ChevronDown } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import AuthLogoutModal from "@/components/modals/auth-logout-modal"

export function AuthProfileDropdown() {
  const [logoutOpen, setLogoutOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          ref={triggerRef}
          render={
            <Button
              type="button"
              variant='link'
              size="icon"
              aria-label="Menu akun"
              className='transition-all'
            >
              <ChevronDown
                aria-hidden="true"
                className="transition-transform group-data-popup-open/button:rotate-180"
              />
            </Button>
          }
        />
        <DropdownMenuContent align="end">
          <DropdownMenuGroup>
            <DropdownMenuItem
              nativeButton={false}
              render={<Link href="/profile" />}
            >
              Edit Profil
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem
              variant="destructive"
              onClick={() => setLogoutOpen(true)}
            >
              Keluar Aplikasi
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <AuthLogoutModal
        open={logoutOpen}
        onOpenChange={setLogoutOpen}
        finalFocus={triggerRef}
      />
    </>
  )
}
