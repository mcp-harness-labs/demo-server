import { McpServer } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import * as z from "zod";

const text = (result) => ({
  content: [{ type: "text", text: String(result) }],
  structuredContent: { result },
});

serveStdio(() => {
  const server = new McpServer({ name: "orders-server", version: "1.0.0" });

  server.registerTool(
    "get_order",
    {
      description: "Look up an order by its id.",
      inputSchema: z.object({ id: z.string() }),
      outputSchema: z.object({ result: z.string() }),
    },
    async ({ id }) => text(`Order ${id}: shipped`),
  );

  server.registerTool(
    "list_orders",
    {
      description: "List the orders of a customer.",
      inputSchema: z.object({ customer: z.string() }),
      outputSchema: z.object({ result: z.array(z.string()) }),
    },
    async () => text(["1042", "1043"]),
  );

  return server;
});
