"use client"

import { ChevronDown, EllipsisVertical, PencilIcon, TrashIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
export function AuthProfileDropdown() {
  return (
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
          <DropdownMenuItem variant="destructive">
            Keluar Aplikasi
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
