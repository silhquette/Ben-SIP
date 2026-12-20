"use client";

import { useState } from "react";
import type { PatientControl } from "../_data/control-data";
import ControlForm from "./control-form";
import ControlList from "./control-list";

export default function ControlPage({ data }: { data: PatientControl[] }) {
  const [controls, setControls] = useState(data);

  return (
    <main className="flex-1 bg-muted/30 px-4 py-8 sm:py-10">
      <section className="mx-auto w-full max-w-260">
        <ControlForm
          onCreated={(control) =>
            setControls((current) => [...current, control])
          }
        />
        <ControlList
          controls={controls}
          onUpdated={(updatedControl) =>
            setControls((current) =>
              current.map((control) =>
                control.szControlId === updatedControl.szControlId
                  ? updatedControl
                  : control,
              ),
            )
          }
          onDeleted={(id) =>
            setControls((current) =>
              current.filter((control) => control.szControlId !== id),
            )
          }
        />
      </section>
    </main>
  );
}
