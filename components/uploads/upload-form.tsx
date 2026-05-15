"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { uploadTypes } from "@/lib/constants";
import type { UploadType } from "@/types/domain";

export function UploadForm() {
  const [selectedType, setSelectedType] = useState<UploadType>("meal");

  return (
    <Card className="space-y-5">
      <div className="space-y-2">
        <h2 className="text-xl font-semibold text-text">New upload</h2>
        <p className="text-sm text-muted">
          Choose the input type, add a short note if helpful, then upload from camera or device.
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {uploadTypes.map((type) => (
          <button
            key={type.value}
            type="button"
            onClick={() => setSelectedType(type.value)}
            className={`rounded-3xl border p-4 text-left transition ${
              selectedType === type.value
                ? "border-accent bg-glow"
                : "border-line bg-panelSoft text-muted hover:text-text"
            }`}
          >
            <p className="text-sm font-medium text-text">{type.label}</p>
            <p className="mt-2 text-xs">{type.helper}</p>
          </button>
        ))}
      </div>
      <div className="grid gap-4">
        <Input type="file" accept="image/*" />
        <Textarea placeholder="Optional note: what you ate, when this was taken, or anything you want the coach to keep in mind." />
      </div>
      <div className="flex flex-wrap gap-3">
        <Button>Upload from device</Button>
        <Button variant="secondary">Open camera flow</Button>
      </div>
    </Card>
  );
}
