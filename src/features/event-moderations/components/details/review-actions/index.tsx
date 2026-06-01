"use client";

import { useState, useTransition } from "react";

import type { EventRequestDTO } from "../../../types";
import { Panel } from "../ui-primitives";
import { ActionBar } from "./action-bar";
import { ReadOnlyNotice } from "./read-only-notice";
import { RejectionForm } from "./rejection-form";

interface Props {
  request: EventRequestDTO;
  onApprove: (requestId: string) => Promise<void>;
  onReject: (requestId: string, reason: string) => Promise<void>;
}

export function ReviewActionsPanel({ request, onApprove, onReject }: Props) {
  const [isPending, startTransition] = useTransition();
  const [showRejectForm, setShowRejectForm] = useState(false);
  const [rejectReason, setRejectReason] = useState("");

  if (request.status !== "pending") {
    return <ReadOnlyNotice status={request.status} />;
  }

  function handleApprove() {
    startTransition(async () => {
      await onApprove(request.id);
    });
  }

  function handleRejectConfirm() {
    if (!rejectReason.trim()) return;
    startTransition(async () => {
      await onReject(request.id, rejectReason.trim());
      setShowRejectForm(false);
      setRejectReason("");
    });
  }

  function handleRejectCancel() {
    setShowRejectForm(false);
    setRejectReason("");
  }

  return (
    <Panel>
      {showRejectForm ? (
        <RejectionForm
          reason={rejectReason}
          isPending={isPending}
          onReasonChange={setRejectReason}
          onConfirm={handleRejectConfirm}
          onCancel={handleRejectCancel}
        />
      ) : (
        <ActionBar
          isPending={isPending}
          onApprove={handleApprove}
          onRejectClick={() => setShowRejectForm(true)}
        />
      )}
    </Panel>
  );
}
