"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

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

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger render={
          <Button variant='link' className='transition-all'>
            <ChevronDown className="transition-transform group-data-popup-open/button:rotate-180" />
          </Button>
        } />
        <DropdownMenuContent>
          <DropdownMenuGroup>
            <DropdownMenuItem>
              Edit Profile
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
      <AuthLogoutModal open={logoutOpen} onOpenChange={setLogoutOpen} />
    </>
  )
}
