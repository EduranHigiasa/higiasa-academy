"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { PrivacyConsentModal } from "@/components/privacy-consent-modal";
import { Button } from "@/components/ui/button";
import { reviewPrivacyAction, cancelReviewAction } from "./actions";

export function ReviewNotice({ version, hash, summary, sexAlreadyAuthorized, hasCompany }: {
  version: string; hash: string; summary: string[]; sexAlreadyAuthorized: boolean; hasCompany: boolean;
}) {
  const router = useRouter();
  const [open, setOpen] = React.useState(true);
  const [pending, start] = React.useTransition();
  const [error, setError] = React.useState<string | null>(null);
  return (
    <>
      <PrivacyConsentModal open={open} version={version} summary={summary} askSexValue sexAlreadyAuthorized={sexAlreadyAuthorized} showSexOption={hasCompany}
        pending={pending} error={error}
        onAccept={(c) => start(async () => {
          const r = await reviewPrivacyAction({ version, hash, sexConsent: c.sexConsent, sex: c.sex });
          if (!r.ok) { setError(r.message); return; }
          router.replace(r.next);
        })}
        onCancel={() => start(async () => { await cancelReviewAction(); router.replace("/"); })} />
      {!open && <Button className="mt-6" onClick={() => setOpen(true)}>Revisar la información</Button>}
    </>
  );
}
