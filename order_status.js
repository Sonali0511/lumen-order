"use strict";
var OrderStatus;
(function (OrderStatus) {
    OrderStatus["Pending"] = "Pending";
    OrderStatus["Processing"] = "Processing";
    OrderStatus["Shipped"] = "Shipped";
    OrderStatus["Delivered"] = "Delivered";
    OrderStatus["Cancelled"] = "Cancelled";
})(OrderStatus || (OrderStatus = {}));
function updateOrderStatus(orderId, status) {
    console.log(`Order ID: ${orderId} has been updated to status: ${status}`);
}
const orders = [
    { orderId: 12345, status: OrderStatus.Shipped },
    { orderId: 12346, status: OrderStatus.Cancelled },
    { orderId: 12347, status: OrderStatus.Pending },
    { orderId: 12348, status: OrderStatus.Processing },
    { orderId: 12349, status: OrderStatus.Delivered }
];
for (const order of orders) {
    updateOrderStatus(order.orderId, order.status);
}
