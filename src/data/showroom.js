// SHOWROOM MASTER: which channel and district each showroom code belongs to.
// The tm-site API only sends the code, so a code that is missing here is reported in
// "unmappedCodes" in /api/retail/summary - add it to this list and it is counted.
//
// channelId: retail1 | retail2 | franchisee | factoryOutlets | specialSale
// Format: [code, channelId, districtId]
const ROWS = [
  // Territory 01
  ['51247', 'retail1', 'LK-11'], // ASICS MBC
  ['51230', 'retail1', 'LK-11'], // ASICS OGF
  ['51279', 'retail1', 'LK-11'], // AVI CCC
  ['51266', 'retail1', 'LK-11'], // AVI MBC
  ['51206', 'retail1', 'LK-11'], // DSI Premier CCC
  ['51267', 'retail1', 'LK-11'], // DSI Premier Havelock
  ['51118', 'retail1', 'LK-21'], // DSI Premier Kandy
  ['51239', 'retail1', 'LK-11'], // DSI Premier MBC
  ['51215', 'retail1', 'LK-11'], // DSI Premier OGF
  ['51301', 'retail1', 'LK-31'], // Galle City Centre Premier
  ['51292', 'retail2', 'LK-11'], // Infinity COD
  ['51280', 'retail2', 'LK-12'], // Infinity Negombo
  ['51296', 'retail2', 'LK-11'], // Infinity Nugegoda
  ['51186', 'retail2', 'LK-11'], // Outlet Store Navinna
  ['51242', 'retail1', 'LK-11'], // Puma MBC
  ['51219', 'retail1', 'LK-11'], // Puma OGF
  ['51207', 'retail2', 'LK-11'], // US Polo CCC EBO
  ['51268', 'retail1', 'LK-11'], // US Polo Havelock
  ['51226', 'retail1', 'LK-21'], // US Polo KCC
  ['51243', 'retail1', 'LK-11'], // US Polo MBC
  ['51217', 'retail1', 'LK-11'], // US Polo OGF
  // Territory 10 (the ones seen so far)
  ['51033', 'retail1', 'LK-71'], // DSI 3 ANURADHAPURA
  ['51078', 'retail1', 'LK-71'], // DSI 4 ANURADHAPURA
  ['51088', 'retail1', 'LK-71'], // DSI 1 KEKIRAWA
  // TODO: add every other showroom code here (T02 - T11)
];

export default ROWS.map(([code, channelId, districtId]) => ({ code, channelId, districtId }));
