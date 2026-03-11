#!/usr/bin/env node

/**
 * ASSA: Anti-Social Social Agent
 * MCP Server Entry Point
 *
 * This server provides Twitter integration with rich UI components.
 * Run with: node dist/index.js
 */

import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createServer } from "./server.js";

async function main() {
  // Check for API key - if not present, use mock mode for testing
  if (!process.env.ARCADE_API_KEY) {
    console.error("");
    console.error("=".repeat(60));
    console.error("  WARNING: ARCADE_API_KEY not set");
    console.error("=".repeat(60));
    console.error("");
    console.error("Running in MOCK mode for testing purposes.");
    console.error("Set ARCADE_API_KEY environment variable for full functionality.");
    console.error("  Get your API key at: https://arcade.dev");
    console.error("=".repeat(60));
    console.error("");
    // Don't exit - continue with mock mode
  }

  const server = createServer();
  const transport = new StdioServerTransport();

  // Connect to stdio transport (for Goose)
  await server.connect(transport);

  const mode = process.env.ARCADE_API_KEY ? "production" : "mock";
  console.error(`ASSA MCP Server running on stdio (${mode} mode)`);
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});