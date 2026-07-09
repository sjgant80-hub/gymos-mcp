#!/usr/bin/env node
// gymos-mcp · MCP stdio server wrapping gymos-sdk · MIT · AI-Native Solutions
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';

const server = new Server({ name: 'gymos-mcp', version: '1.0.0' }, { capabilities: { tools: {} } });

const TOOLS = [
  {
    name: 'gymos_bloom_decompose',
    description: 'bloomDecompose · from gymos-sdk',
    inputSchema: { type: 'object', properties: {} },
    handler: async (args) => {
      const { bloomDecompose } = await import('@ai-native-solutions/gymos-sdk');
      return typeof bloomDecompose === 'function' ? await bloomDecompose(args) : { error: 'bloomDecompose not callable' };
    }
  },
  {
    name: 'gymos_bloom_route',
    description: 'bloomRoute · from gymos-sdk',
    inputSchema: { type: 'object', properties: {} },
    handler: async (args) => {
      const { bloomRoute } = await import('@ai-native-solutions/gymos-sdk');
      return typeof bloomRoute === 'function' ? await bloomRoute(args) : { error: 'bloomRoute not callable' };
    }
  },
  {
    name: 'gymos_persist',
    description: 'persist · from gymos-sdk',
    inputSchema: { type: 'object', properties: {} },
    handler: async (args) => {
      const { persist } = await import('@ai-native-solutions/gymos-sdk');
      return typeof persist === 'function' ? await persist(args) : { error: 'persist not callable' };
    }
  },
  {
    name: 'gymos_recall',
    description: 'recall · from gymos-sdk',
    inputSchema: { type: 'object', properties: {} },
    handler: async (args) => {
      const { recall } = await import('@ai-native-solutions/gymos-sdk');
      return typeof recall === 'function' ? await recall(args) : { error: 'recall not callable' };
    }
  },
  {
    name: 'gymos_go_to_section',
    description: 'goToSection · from gymos-sdk',
    inputSchema: { type: 'object', properties: {} },
    handler: async (args) => {
      const { goToSection } = await import('@ai-native-solutions/gymos-sdk');
      return typeof goToSection === 'function' ? await goToSection(args) : { error: 'goToSection not callable' };
    }
  },
  {
    name: 'gymos_toggle_mobile_nav',
    description: 'toggleMobileNav · from gymos-sdk',
    inputSchema: { type: 'object', properties: {} },
    handler: async (args) => {
      const { toggleMobileNav } = await import('@ai-native-solutions/gymos-sdk');
      return typeof toggleMobileNav === 'function' ? await toggleMobileNav(args) : { error: 'toggleMobileNav not callable' };
    }
  }
];

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: TOOLS.map(({ handler, ...rest }) => rest)
}));

server.setRequestHandler(CallToolRequestSchema, async (req) => {
  const t = TOOLS.find(x => x.name === req.params.name);
  if (!t) throw new Error('unknown tool: ' + req.params.name);
  const result = await t.handler(req.params.arguments || {});
  return { content: [{ type: 'text', text: JSON.stringify(result) }] };
});

await server.connect(new StdioServerTransport());
console.error('gymos-mcp v1.0.0 · stdio ready');
