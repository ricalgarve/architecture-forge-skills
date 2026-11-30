// Referência Canônica: Saga Orchestrator com Compensação Reversa (Ford et al., cap. 11 e 12)

export interface SagaStep<Ctx> {
  name: string;
  execute(ctx: Ctx): Promise<void>;
  compensate(ctx: Ctx): Promise<void>;
}

export async function runSaga<Ctx>(steps: SagaStep<Ctx>[], ctx: Ctx): Promise<void> {
  const completed: SagaStep<Ctx>[] = [];
  try {
    for (const step of steps) {
      await step.execute(ctx);
      completed.push(step);
    }
  } catch (err) {
    for (const step of completed.reverse()) {
      await step.compensate(ctx);
    }
    throw err;
  }
}
