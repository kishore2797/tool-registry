/**
 * Tool Registry — Define and invoke tools with JSON schema
 *
 * OpenAI function-calling compatible format.
 */

const history = [];

const BUILTIN = {
  search: {
    name: 'search',
    description: 'Search the knowledge base for documents',
    parameters: {
      type: 'object',
      properties: { query: { type: 'string', description: 'Search query' } },
      required: ['query'],
    },
    handler: (args) => ({
      results: [
        { title: 'Doc 1', snippet: `Matches for "${args.query}"` },
        { title: 'Doc 2', snippet: 'Related content' },
      ],
    }),
  },
  calculate: {
    name: 'calculate',
    description: 'Evaluate a simple math expression',
    parameters: {
      type: 'object',
      properties: { expression: { type: 'string', description: 'Math expression, e.g. 2+3*4' } },
      required: ['expression'],
    },
    handler: (args) => {
      const expr = String(args.expression).replace(/[^0-9+\-*/().\s]/g, '');
      try {
        return { result: Function(`"use strict"; return (${expr})`)() };
      } catch {
        return { error: 'Invalid expression' };
    },
  },
  fetch: {
    name: 'fetch',
    description: 'Fetch content from a URL',
    parameters: {
      type: 'object',
      properties: { url: { type: 'string', description: 'URL to fetch' } },
      required: ['url'],
    },
    handler: (args) => ({
      url: args.url,
      status: 'mock',
      content: `[Mock] Fetched ${args.url}`,
    }),
  },
  format: {
    name: 'format',
    description: 'Format text (upper, lower, reverse)',
    parameters: {
      type: 'object',
      properties: {
        text: { type: 'string', description: 'Text to format' },
        style: { type: 'string', enum: ['upper', 'lower', 'reverse'], description: 'Format style' },
      },
      required: ['text', 'style'],
    },
    handler: (args) => {
      const { text, style } = args;
      let out = text;
      if (style === 'upper') out = text.toUpperCase();
      else if (style === 'lower') out = text.toLowerCase();
      else if (style === 'reverse') out = text.split('').reverse().join('');
      return { formatted: out };
    },
  },
};

const custom = new Map();

export function getTools() {
  const built = Object.values(BUILTIN).map(({ name, description, parameters }) => ({
    name,
    description,
    parameters,
  }));
  const cust = [...custom.values()].map(({ name, description, parameters }) => ({
    name,
    description,
    parameters,
  }));
  return [...built, ...cust];
}

export function invoke(name, args = {}) {
  const tool = BUILTIN[name] || custom.get(name);
  if (!tool) return { error: `Unknown tool: ${name}` };

  try {
    const result = tool.handler(args);
    history.unshift({ name, args, result, timestamp: new Date().toISOString() });
    if (history.length > 50) history.pop();
    return { success: true, result };
  } catch (e) {
    return { success: false, error: e.message };
  }
}

export function register(tool) {
  const { name, description, parameters, handler } = tool;
  if (!name || !handler) return false;
  custom.set(name, {
    name,
    description: description || '',
    parameters: parameters || { type: 'object', properties: {} },
    handler,
  });
  return true;
}

export function getHistory() {
  return [...history];
}
