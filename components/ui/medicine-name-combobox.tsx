"use client";

import { useState } from "react";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type MedicineNameComboboxProps = {
  value: string;
  items: readonly string[];
  onValueChange: (value: string) => void;
};

export function MedicineNameCombobox({
  value,
  items,
  onValueChange,
}: MedicineNameComboboxProps) {
  const [open, setOpen] = useState(false);
  const filteredItems = items.filter((item) =>
    item.toLowerCase().includes(value.trim().toLowerCase()),
  );

  return (
    <Field className="relative">
      <FieldLabel htmlFor="medicine-name">Nama Obat *</FieldLabel>
      <div className="relative">
        <Input
          id="medicine-name"
          value={value}
          className="w-full"
          placeholder="Cari atau ketik nama obat"
          required
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls="medicine-name-options"
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            onValueChange(event.target.value);
            setOpen(true);
          }}
          onBlur={() => {
            window.setTimeout(() => setOpen(false), 100);
          }}
        />
        {open && (
          <div
            id="medicine-name-options"
            role="listbox"
            className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-lg border bg-popover p-1 text-popover-foreground shadow-md"
          >
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <button
                  key={item}
                  type="button"
                  role="option"
                  aria-selected={item === value}
                  className="w-full rounded-md px-2 py-1.5 text-left text-sm outline-none hover:bg-accent hover:text-accent-foreground"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    onValueChange(item);
                    setOpen(false);
                  }}
                >
                  {item}
                </button>
              ))
            ) : (
              <p className="px-2 py-1.5 text-sm text-muted-foreground">
                Nama baru bisa langsung diketik dan disimpan.
              </p>
            )}
          </div>
        )}
      </div>
    </Field>
  );
}
