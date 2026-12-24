// delivery.js - calculates delivery fee for an order
// Rules: free for members or orders >= 50, otherwise 3 + 0.5 per km

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const standardFee = 3 + distanceKm * 0.5;

// decision
let deliveryFee;
let freeDelivery;

if (isMember || orderTotal >= 50) {
  freeDelivery = true;
  deliveryFee = 0;
} else {
  freeDelivery = false;
  deliveryFee = standardFee;
}

// result
if (freeDelivery) {
  console.log(`Order: ${orderTotal}, Distance: ${distanceKm} km, Member: ${isMember} -> Free delivery! Fee: ${deliveryFee}`);
} else {
  console.log(`Order: ${orderTotal}, Distance: ${distanceKm} km, Member: ${isMember} -> Standard delivery. Fee: ${deliveryFee}`);
}