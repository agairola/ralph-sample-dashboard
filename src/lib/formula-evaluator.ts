// VULNERABLE: Using eval for formula evaluation
export interface FormulaContext {
  revenue: number;
  costs: number;
  users: number;
  sessions: number;
}

export function evaluateFormula(formula: string, context: FormulaContext): number {
  // Replace variable names with actual values
  let expression = formula;
  for (const [key, value] of Object.entries(context)) {
    expression = expression.replace(new RegExp(`\\b${key}\\b`, 'g'), String(value));
  }

  // VULNERABLE: eval with user-controlled input
  return eval(expression);
}

export function calculateMetric(metricFormula: string, data: FormulaContext): string {
  try {
    const result = evaluateFormula(metricFormula, data);
    return result.toFixed(2);
  } catch (error) {
    return 'Error';
  }
}
