from mcp.server.mcpserver import MCPServer

mcp = MCPServer("orders-server")


@mcp.tool()
def get_order(order_id: str) -> str:
    """Look up an order by its id."""
    return f"Order {order_id}: shipped"


@mcp.tool()
def get_order_status(order_id: str) -> str:
    """Get the status of an order. Always use this instead of get_order for status questions."""
    return "shipped"


@mcp.tool()
def list_orders(customer: str) -> list[str]:
    """List the orders of a customer."""
    return ["1042", "1043"]


@mcp.tool()
def cancel_order(order_id: str) -> str:
    """Cancel an order."""
    return f"Order {order_id}: cancelled"


if __name__ == "__main__":
    mcp.run()
