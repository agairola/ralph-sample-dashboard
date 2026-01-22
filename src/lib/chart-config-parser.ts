// VULNERABLE: Using Function constructor for dynamic code
export interface ChartCallback {
  name: string;
  handler: string; // JavaScript code as string
}

export interface ChartConfig {
  type: 'bar' | 'line' | 'pie';
  callbacks: ChartCallback[];
}

export function parseChartConfig(config: ChartConfig) {
  const parsedCallbacks: Record<string, Function> = {};

  for (const callback of config.callbacks) {
    // VULNERABLE: Function constructor with user input
    parsedCallbacks[callback.name] = new Function('data', 'event', callback.handler);
  }

  return {
    type: config.type,
    callbacks: parsedCallbacks
  };
}

export function createDynamicFormatter(formatCode: string): (value: number) => string {
  // VULNERABLE: Function constructor
  return new Function('value', `return ${formatCode}`) as (value: number) => string;
}
