"use client";
import { ActionForm, SubmitButton, Select, Textarea } from "@/components/form";
import { respondDsrAction } from "./actions";

export function RespondDsrForm({ id, status, response }: { id: string; status: string; response: string | null }) {
  return (
    <ActionForm action={respondDsrAction} className="space-y-2">
      <input type="hidden" name="id" value={id} />
      <Select name="status" defaultValue={status} aria-label="Estado de la solicitud">
        <option value="recibida">Recibida</option><option value="en_tramite">En trámite</option><option value="respondida">Respondida</option><option value="rechazada">Rechazada</option>
      </Select>
      <Textarea name="response" rows={2} defaultValue={response ?? ""} aria-label="Respuesta al titular" placeholder="Respuesta o gestión realizada (visible para el titular al consultar el estado)" />
      <SubmitButton size="sm" variant="secondary">Actualizar</SubmitButton>
    </ActionForm>
  );
}
