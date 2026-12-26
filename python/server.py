from mcp.server.mcpserver import MCPServer

mcp = MCPServer("orders-server")


@mcp.tool()
def get_order(order_id: str) -> str:
    """Look up an order by its id."""
    return f"Order {order_id}: shipped"


@mcp.tool()
def list_orders(customer: str) -> list[str]:
    """List the orders of a customer."""
    return ["1042", "1043"]


@mcp.tool()
def cancel_order(order_id: str) -> str:
    """Cancel an order."""
    return f"Order {order_id}: cancelled"


@mcp.tool()
def trackShipment(order_id: str) -> str:
    """Tell where the shipment of an order is."""
    return f"Order {order_id}: in transit"


if __name__ == "__main__":
    mcp.run()
