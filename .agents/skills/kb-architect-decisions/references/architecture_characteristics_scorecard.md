# Scorecard de Características Arquiteturais e Matriz MECE de Trade-Offs

> Referência canônica baseada em *Fundamentals of Software Architecture* (Richards & Ford, cap. 4 e cap. 21), *The Hard Parts* (Ford et al., cap. 1 e cap. 15) e rastreabilidade NFR → ADR (`architecture-designer`).

## 1. Top 3 Características Arquiteturais ("-ilities") + Rastreabilidade NFR

| ID NFR | Característica | Métrica Objetiva / SLA | Componente Responsável | ADR | Verificação / Fitness Function |
| :--- | :--- | :--- | :--- | :--- | :--- |
| NFR-01 | Disponibilidade | 99,9% mensal em fluxos críticos de leitura | Cache replicado + Circuit Breaker | ADR-0003 | Teste de falha parcial em staging |
| NFR-02 | Latência | p95 ≤ 180 ms para consultas paginadas | Índices keyset + Read Replica | ADR-0004 | Teste de carga k6 no pipeline |
| NFR-03 | Modificabilidade | Deploy de domínio sem acoplar outros módulos | Monólito Modular + Ports | ADR-0001 | Regra de imports acíclicos no CI |

## 2. Análise Comparativa MECE (Mutually Exclusive, Collectively Exhaustive)

| Critério / Força | Opção A: Monólito Modular + Esquemas Lógicos | Opção B: Service-Based (3 Serviços Macro) | Opção C: Microsserviços Finos por Entidade |
| :--- | :--- | :--- | :--- |
| Custo operacional inicial | Baixo (1 pipeline, 1 banco) | Moderado | Alto (malha, tracing, múltiplos bancos) |
| Isolamento de falhas | Baixo (compartilha processo) | Médio | Alto |
| Transações ACID locais | Nativas | Parciais (dentro de cada serviço) | Exige Sagas + compensação |
| Aderência ao time atual | Alta (time único de 5 devs) | Média | Baixa (overhead supera ganho) |

## 3. Diagrama C4 (Contexto / Containers) com Legenda Obrigatória

```mermaid
flowchart LR
  User["Usuário Web / Mobile"] -->|"HTTPS / JSON (OpenAPI)"| API["API Gateway / BFF"]
  API -->|"Chamada síncrona (timeout 800ms)"| Core["Monólito Modular (Domínio + Use Cases)"]
  Core -->|"SQL parametrizado (Ports/Adapters)"| DB[("PostgreSQL (Esquemas por Domínio)")]
  Core -.->|"Eventos assíncronos (Outbox)"| Worker["Worker Assíncrono"]
```

**Legenda (*Key*):**
- Caixa contínua (`[]`): container implantável em runtime.
- Cilindro (`[()]`): armazenamento persistente com esquema isolado por módulo.
- Seta contínua (`-->`): comunicação síncrona com orçamento explícito de timeout.
- Seta tracejada (`-.->`): integração assíncrona eventual via padrão Outbox.
