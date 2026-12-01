enum OrderStatus {
    Pending = "Pending",
    Processing = "Processing",
    Shipped = "Shipped",
    Delivered = "Delivered",
    Cancelled = "Cancelled"
}

function updateOrderStatus(orderId: number, status: OrderStatus): void {
    console.log(`Order ID: ${orderId} has been updated to status: ${status}`);
}

const orders: { orderId: number; status: OrderStatus }[] = [
    { orderId: 12345, status: OrderStatus.Shipped },
    { orderId: 12346, status: OrderStatus.Cancelled },
    { orderId: 12347, status: OrderStatus.Pending },
    { orderId: 12348, status: OrderStatus.Processing },
    { orderId: 12349, status: OrderStatus.Delivered }
];

for (const order of orders) {
    updateOrderStatus(order.orderId, order.status);
}