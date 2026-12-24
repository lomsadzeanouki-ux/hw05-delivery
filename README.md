# hw05-delivery

Order: 42, Distance: 6 km, Member: false -> Standard delivery. Fee: 6

## Test cases
- Member (orderTotal: 20, distanceKm: 8, isMember: true):
  Order: 20, Distance: 8 km, Member: true -> Free delivery! Fee: 0
- Big order (orderTotal: 55, distanceKm: 10, isMember: false):
  Order: 55, Distance: 10 km, Member: false -> Free delivery! Fee: 0
- Small order far away (orderTotal: 42, distanceKm: 6, isMember: false):
  Order: 42, Distance: 6 km, Member: false -> Standard delivery. Fee: 6

## Bug
I accidentally used && instead of || in the if statement, so a membr with a small order still got charged. Changing && to || fixed it
