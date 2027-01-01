// A basket is a list of { name, pence, quantity }. Delivery is free from £50.
const FREE_DELIVERY_FROM = 5000;
const DELIVERY = 495;

const subtotal = (items) => items.reduce((sum, i) => sum + i.pence * i.quantity, 0);
const delivery = (items) => (subtotal(items) >= FREE_DELIVERY_FROM ? 0 : DELIVERY);
const total = (items) => subtotal(items) + delivery(items);

module.exports = { subtotal, delivery, total };
