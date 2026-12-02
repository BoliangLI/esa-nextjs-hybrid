"use server";

import { cookies } from "next/headers";

export interface NoteEntry {
  id: string;
  tag: string;
  text: string;
  createdAt: string;
}

export interface ActionState {
  notes: NoteEntry[];
  message: string;
  updatedAt: string | null;
}

const COOKIE_NAME = "esa_next_notes";

function parseNotes(raw: string | undefined): NoteEntry[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.slice(0, 12);
  } catch {
    return [];
  }
}

export async function addNoteAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const cookieStore = await cookies();
  const existing = parseNotes(cookieStore.get(COOKIE_NAME)?.value);

  const intent = String(formData.get("intent") ?? "add");

  if (intent === "clear") {
    cookieStore.delete(COOKIE_NAME);
    return {
      notes: [],
      message: "Cleared cookie-backed notes on the server.",
      updatedAt: new Date().toISOString(),
    };
  }

  const text = String(formData.get("note") ?? "").trim();
  const tag = String(formData.get("tag") ?? "general").trim();

  if (!text) {
    return {
      notes: existing,
      message: "Enter a note message before submitting.",
      updatedAt: new Date().toISOString(),
    };
  }

  const entry: NoteEntry = {
    id: crypto.randomUUID().slice(0, 8),
    tag: tag.slice(0, 24),
    text: text.slice(0, 140),
    createdAt: new Date().toISOString(),
  };

  const nextNotes = [entry, ...existing].slice(0, 8);

  cookieStore.set(COOKIE_NAME, JSON.stringify(nextNotes), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24,
  });

  return {
    notes: nextNotes,
    message: `Stored note ${entry.id} via Server Action.`,
    updatedAt: entry.createdAt,
  };
}
