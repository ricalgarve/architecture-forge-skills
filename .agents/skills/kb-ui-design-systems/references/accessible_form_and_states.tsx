// Referência Canônica: Formulário Acessível + Cobertura Completa de Estados (Loading/Empty/Error) + Microcopy
// Baseado em vercel-labs/agent-skills (web-design-guidelines — MIT) e princípios de anthropics/skills (frontend-design).

import React, { useRef, useState } from "react";

export interface ReportSummary {
  readonly id: string;
  readonly title: string;
}

export function ReportCatalogStateView({
  status,
  items,
  errorMessage,
  onRetry,
  onCreateFirst,
}: {
  status: "loading" | "error" | "ready";
  items: readonly ReportSummary[];
  errorMessage?: string;
  onRetry: () => void;
  onCreateFirst: () => void;
}) {
  if (status === "loading") {
    return <p role="status" aria-live="polite">Carregando relatórios...</p>;
  }
  if (status === "error") {
    return (
      <div role="alert">
        <p>{errorMessage ?? "Não foi possível carregar os relatórios agora."}</p>
        <button type="button" onClick={onRetry}>Tentar novamente</button>
      </div>
    );
  }
  if (items.length === 0) {
    return (
      <section aria-label="Nenhum relatório publicado">
        <p>Nenhum relatório publicado ainda.</p>
        <button type="button" onClick={onCreateFirst}>Publicar primeiro relatório</button>
      </section>
    );
  }
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.title}</li>
      ))}
    </ul>
  );
}

export function PublishReportForm({ onPublish }: { onPublish: (title: string) => Promise<void> }) {
  const [title, setTitle] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const titleInputRef = useRef<HTMLInputElement | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const cleaned = title.trim();
    if (cleaned.length < 3) {
      setFieldError("Informe um título com pelo menos 3 caracteres.");
      titleInputRef.current?.focus();
      return;
    }

    setFieldError(null);
    setFeedback(null);
    setSubmitting(true);
    try {
      await onPublish(cleaned);
      setTitle("");
      setFeedback("Relatório publicado.");
    } catch {
      setFieldError("Falha ao publicar. Verifique a conexão e tente novamente.");
      titleInputRef.current?.focus();
    } finally {
      setSubmitting(false);
    }
  };

  const errorId = "report-title-error";

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="report-title">Título do relatório</label>
      <input
        id="report-title"
        ref={titleInputRef}
        type="text"
        value={title}
        aria-invalid={fieldError ? "true" : "false"}
        aria-describedby={fieldError ? errorId : undefined}
        onChange={(e) => setTitle(e.target.value)}
      />
      {fieldError && (
        <p id={errorId} role="alert">
          {fieldError}
        </p>
      )}
      <button type="submit" disabled={submitting}>
        {submitting ? "Publicando..." : "Publicar relatório"}
      </button>
      {feedback && (
        <p role="status" aria-live="polite">
          {feedback}
        </p>
      )}
    </form>
  );
}
