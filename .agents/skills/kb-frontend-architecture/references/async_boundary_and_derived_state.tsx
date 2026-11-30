// Referência Canônica: Eliminação de Waterfall + Serialização Mínima + Estado Derivado sem useEffect
// Baseado em vercel-labs/agent-skills (react-best-practices — MIT).

import React, { useState } from "react";

export interface ProjectSummaryDTO {
  readonly id: string;
  readonly name: string;
  readonly archived: boolean;
}

// === 1. Busca Paralela na Fronteira Server (Sem Waterfall) + Projeção Mínima ===
export async function loadDashboardViewModel(
  fetchUser: () => Promise<{ displayName: string; internalSecretHash: string }>,
  fetchProjects: () => Promise<ProjectSummaryDTO[]>,
) {
  const [user, projects] = await Promise.all([fetchUser(), fetchProjects()]);
  return {
    // Nunca serializa campos internos sensíveis para o Client Component
    userDisplayName: user.displayName,
    projects,
  };
}

// === 2. Client Component com Estado Derivado Calculado no Render (Sem useEffect) ===
export function ProjectFilterList({
  userDisplayName,
  projects,
}: {
  userDisplayName: string;
  projects: readonly ProjectSummaryDTO[];
}) {
  const [query, setQuery] = useState("");
  const [showArchived, setShowArchived] = useState(false);

  // Derivado puro durante o render — evita double-render e sincronização frágil em useEffect
  const normalizedQuery = query.trim().toLowerCase();
  const visibleProjects = projects.filter((p) => {
    if (!showArchived && p.archived) return false;
    return p.name.toLowerCase().includes(normalizedQuery);
  });

  return (
    <section aria-label={`Projetos de ${userDisplayName}`}>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Filtrar projetos"
      />
      <label>
        <input
          type="checkbox"
          checked={showArchived}
          onChange={(e) => setShowArchived(e.target.checked)}
        />
        Mostrar arquivados
      </label>
      <ul>
        {visibleProjects.map((p) => (
          <li key={p.id}>{p.name}</li>
        ))}
      </ul>
    </section>
  );
}
