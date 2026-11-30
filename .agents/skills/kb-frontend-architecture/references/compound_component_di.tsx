// Referência Canônica: Compound Component + Interface Genérica { state, actions, meta } + Explicit Variants
// Baseado em vercel-labs/agent-skills (composition-patterns — MIT).

import React, { createContext, use, useRef, useState } from "react";

// === 1. Contrato Genérico Desacoplado da Implementação de Estado ===
export interface ComposerState {
  readonly text: string;
  readonly isSubmitting: boolean;
}

export interface ComposerActions {
  setText(next: string): void;
  submit(): Promise<void>;
}

export interface ComposerMeta {
  readonly inputRef: React.RefObject<HTMLTextAreaElement | null>;
}

export interface ComposerContextValue {
  readonly state: ComposerState;
  readonly actions: ComposerActions;
  readonly meta: ComposerMeta;
}

const ComposerContext = createContext<ComposerContextValue | null>(null);

function useComposerContext(): ComposerContextValue {
  const ctx = use(ComposerContext);
  if (!ctx) throw new Error("Composer.* deve ser renderizado dentro de um ComposerProvider");
  return ctx;
}

// === 2. Providers Intercambiáveis (Local vs. Externo) ===
export function DraftComposerProvider({
  children,
  onSend,
}: {
  children: React.ReactNode;
  onSend: (text: string) => Promise<void>;
}) {
  const [text, setText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  const submit = async () => {
    const trimmed = text.trim();
    if (!trimmed || isSubmitting) return;
    setIsSubmitting(true);
    try {
      await onSend(trimmed);
      setText("");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ComposerContext value={{ state: { text, isSubmitting }, actions: { setText, submit }, meta: { inputRef } }}>
      {children}
    </ComposerContext>
  );
}

// === 3. Subcomponentes Compostos (Zero boolean props de modo) ===
function Frame({ children }: { children: React.ReactNode }) {
  const { actions } = useComposerContext();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void actions.submit();
      }}
    >
      {children}
    </form>
  );
}

function Input({ placeholder }: { placeholder: string }) {
  const { state, actions, meta } = useComposerContext();
  return (
    <textarea
      ref={meta.inputRef}
      value={state.text}
      placeholder={placeholder}
      disabled={state.isSubmitting}
      onChange={(e) => actions.setText(e.target.value)}
    />
  );
}

function SubmitButton({ label }: { label: string }) {
  const { state } = useComposerContext();
  return (
    <button type="submit" disabled={state.isSubmitting || state.text.trim().length === 0}>
      {state.isSubmitting ? "Enviando..." : label}
    </button>
  );
}

export const Composer = { Frame, Input, SubmitButton };

// === 4. Explicit Variants em vez de <Composer isThread isEdit /> ===
export function NewThreadComposer({ onSend }: { onSend: (text: string) => Promise<void> }) {
  return (
    <DraftComposerProvider onSend={onSend}>
      <Composer.Frame>
        <Composer.Input placeholder="Inicie uma nova discussão..." />
        <Composer.SubmitButton label="Publicar tópico" />
      </Composer.Frame>
    </DraftComposerProvider>
  );
}
