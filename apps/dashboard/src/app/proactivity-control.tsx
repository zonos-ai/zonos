"use client";

import { Badge } from "@zonos/ui/components/badge";
import { Slider } from "@zonos/ui/components/slider";
import { useState } from "react";

const modes = [
  { label: "Suggest", description: "Ask for approval before acting." },
  {
    label: "Auto",
    description: "Handle routine work and ask before risky actions.",
  },
  {
    label: "Unrestricted",
    description: "Act independently within the agent’s permissions.",
  },
] as const;

export function ProactivityControl() {
  const [level, setLevel] = useState(1);
  const mode = modes[level];

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="grid gap-2">
        <Badge variant="secondary" aria-hidden="true">
          {mode.label}
        </Badge>
        <p
          id="proactivity-description"
          className="text-sm leading-relaxed text-muted-foreground"
        >
          {mode.description}
        </p>
      </div>
      <div className="grid gap-2">
        <Slider
          min={0}
          max={modes.length - 1}
          step={1}
          value={[level]}
          onValueChange={([nextLevel]) => setLevel(nextLevel)}
          className="h-7"
          thumbProps={{
            "aria-label": "Proactivity",
            "aria-valuetext": mode.label,
            "aria-describedby": "proactivity-description",
          }}
        />
        <div
          aria-hidden="true"
          className="grid grid-cols-3 text-xs text-muted-foreground"
        >
          <span className="text-left">{modes[0].label}</span>
          <span className="text-center">{modes[1].label}</span>
          <span className="text-right">{modes[2].label}</span>
        </div>
      </div>
    </div>
  );
}
