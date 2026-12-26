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
      inputSchema: z.object({ order_id: z.string() }),
      outputSchema: z.object({ result: z.string() }),
    },
    async ({ order_id }) => text(`Order ${order_id}: shipped`),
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

  server.registerTool(
    "cancel_order",
    {
      description: "Cancel an order.",
      inputSchema: z.object({ order_id: z.string() }),
      outputSchema: z.object({ result: z.string() }),
    },
    async ({ order_id }) => text(`Order ${order_id}: cancelled`),
  );

  return server;
});
