"use server";
import { requireActiveMembership } from "@/lib/participant";
import { createExternal } from "@/lib/server/external";
import type { ActionResult } from "@/lib/action";

export async function createExternalAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const { supabase, active } = await requireActiveMembership();
  return createExternal(supabase, fd, [active.id], active.company_id);
}
