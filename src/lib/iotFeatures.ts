export type RuleOperator = ">" | "<" | "=";
export interface AutomationRule { id: string; inputGpio: number; operator: RuleOperator; threshold: number; outputGpio: number; value: number; }
export interface ScheduleRule { id: string; outputGpio: number; hour: number; minute: number; value: number; }
export const newAutomationRule = (): AutomationRule => ({ id: crypto.randomUUID(), inputGpio: 34, operator: ">", threshold: 2000, outputGpio: 2, value: 1 });
export const newScheduleRule = (): ScheduleRule => ({ id: crypto.randomUUID(), outputGpio: 2, hour: 18, minute: 0, value: 1 });
