// FIXED LISTS: districts, channels and sub-channels (with the API codes).
// People (TMs, regions, managers, company heads) are in employees.json.

export const districts = [
  { id: 'LK-11', slug: 'colombo', name: 'Colombo', province: 'western' },
  { id: 'LK-12', slug: 'gampaha', name: 'Gampaha', province: 'western' },
  { id: 'LK-13', slug: 'kalutara', name: 'Kalutara', province: 'western' },
  { id: 'LK-21', slug: 'kandy', name: 'Kandy', province: 'central' },
  { id: 'LK-22', slug: 'matale', name: 'Matale', province: 'central' },
  { id: 'LK-23', slug: 'nuwara-eliya', name: 'Nuwara Eliya', province: 'central' },
  { id: 'LK-31', slug: 'galle', name: 'Galle', province: 'southern' },
  { id: 'LK-32', slug: 'matara', name: 'Matara', province: 'southern' },
  { id: 'LK-33', slug: 'hambantota', name: 'Hambantota', province: 'southern' },
  { id: 'LK-41', slug: 'jaffna', name: 'Jaffna', province: 'northern' },
  { id: 'LK-42', slug: 'kilinochchi', name: 'Kilinochchi', province: 'northern' },
  { id: 'LK-43', slug: 'mannar', name: 'Mannar', province: 'northern' },
  { id: 'LK-44', slug: 'vavuniya', name: 'Vavuniya', province: 'northern' },
  { id: 'LK-45', slug: 'mullaitivu', name: 'Mullaitivu', province: 'northern' },
  { id: 'LK-51', slug: 'batticaloa', name: 'Batticaloa', province: 'eastern' },
  { id: 'LK-52', slug: 'ampara', name: 'Ampara', province: 'eastern' },
  { id: 'LK-53', slug: 'trincomalee', name: 'Trincomalee', province: 'eastern' },
  { id: 'LK-61', slug: 'kurunegala', name: 'Kurunegala', province: 'north-western' },
  { id: 'LK-62', slug: 'puttalam', name: 'Puttalam', province: 'north-western' },
  { id: 'LK-71', slug: 'anuradhapura', name: 'Anuradhapura', province: 'north-central' },
  { id: 'LK-72', slug: 'polonnaruwa', name: 'Polonnaruwa', province: 'north-central' },
  { id: 'LK-81', slug: 'badulla', name: 'Badulla', province: 'uva' },
  { id: 'LK-82', slug: 'moneragala', name: 'Moneragala', province: 'uva' },
  { id: 'LK-91', slug: 'ratnapura', name: 'Ratnapura', province: 'sabaragamuwa' },
  { id: 'LK-92', slug: 'kegalle', name: 'Kegalle', province: 'sabaragamuwa' },
];

export const retailChannels = [
  { id: 'retail1', name: 'Retail 01' },
  { id: 'retail2', name: 'Retail 02' },
  { id: 'franchisee', name: 'Franchise' },
  { id: 'factoryOutlets', name: 'Factory Outlet' },
  { id: 'specialSale', name: 'Special Sales' },
];

// apiCode = the "sub_channel" value the sub-channel-tm API expects (<channel code>-<main channel 500>)
export const wholesaleSubChannels = [
  { id: 'vansale', name: 'Vansale', apiCode: '552-500' },
  { id: 'distributors', name: 'Distributors', apiCode: '500-500' },
  { id: 'mbo', name: 'MBO', apiCode: '556-500' },
  { id: 'institutional', name: 'Institutional', apiCode: '558-500' },
];