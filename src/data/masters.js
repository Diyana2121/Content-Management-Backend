// STATIC MASTER LISTS - things the etarget APIs do not send.
// Edit this file by hand when a TM, region or district changes.
// (Photos are not here: they live in the frontend.)

export const company = {
  retail: { headName: 'Haritha Indeepa', headTitle: 'Head of Retail', territoryManagerCount: 12 },
  wholesale: { headName: 'Raj Kumar', headTitle: 'Head of Wholesale', territoryManagerCount: 10 },
};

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
  { id: 'LK-92', slug: 'kegalle', name: 'Kegalle', province: 'sabaragamuwa' },];

/* ---------------- RETAIL ---------------- */

export const retailChannels = [
  { id: 'retail1', name: 'Retail 01' },
  { id: 'retail2', name: 'Retail 02' },
  { id: 'franchisee', name: 'Franchise' },
  { id: 'factoryOutlets', name: 'Factory Outlet' },
  { id: 'specialSale', name: 'Special Sales' },
];

// tmCode = the TM's EPF in the etarget APIs (DSS + EPF number padded to 6 digits)
// T11 (Special Sales): EPF not known yet, so tmCode is null and the territory is skipped.
export const retailTerritories = [
  { id: 'T01', name: 'Territory 01', tm: 'Isuru Sampath', tmCode: 'DSS002591', kind: 'premier-ebo', districtIds: [] },
  { id: 'T02', name: 'Territory 02', tm: 'Chaminda Silva', tmCode: 'DSS008922', kind: 'regular', districtIds: ['LK-11'] },
  { id: 'T03', name: 'Territory 03', tm: 'Sandun Weerathunga', tmCode: 'DSS005397', kind: 'regular', districtIds: ['LK-11'] },
  { id: 'T04', name: 'Territory 04', tm: 'Ranga Mahesh', tmCode: 'DSS003216', kind: 'regular', districtIds: ['LK-12'] },
  { id: 'T05', name: 'Territory 05', tm: 'Gayan Chinthana', tmCode: 'DSS008988', kind: 'regular', districtIds: ['LK-61', 'LK-62', 'LK-92'] },
  { id: 'T06', name: 'Territory 06', tm: 'Anoj Perera', tmCode: 'DSS002339', kind: 'regular', districtIds: ['LK-21', 'LK-23', 'LK-22'] },
  { id: 'T07', name: 'Territory 07', tm: 'Roshan Amaraweera', tmCode: 'DSS004311', kind: 'regular', districtIds: ['LK-31', 'LK-32', 'LK-33'] },
  { id: 'T08', name: 'Territory 08', tm: 'Yohan Chinthaka', tmCode: 'DSS008981', kind: 'regular', districtIds: ['LK-91', 'LK-13'] },
  { id: 'T09', name: 'Territory 09', tm: 'Yohan Shalinda', tmCode: 'DSS008139', kind: 'regular', districtIds: ['LK-51', 'LK-52', 'LK-82', 'LK-81'] },
  { id: 'T10', name: 'Territory 10', tm: 'N. Mangaleshwaran', tmCode: 'DSS006447', kind: 'regular', districtIds: ['LK-71', 'LK-72', 'LK-53', 'LK-42', 'LK-45', 'LK-44', 'LK-41'] },
  { id: 'T11', name: 'Territory 11', tm: 'Mr. Chandima Sumanadasa', tmCode: null, kind: 'special-sales', districtIds: [] },
];

/* ---------------- WHOLESALE ---------------- */

export const wholesaleRegions = [
  { id: 'R1', name: 'Region 1', manager: 'Mr. Buddika Udakara', zone: 'ZONE 01' },
  { id: 'R2', name: 'Region 2', manager: 'Mr. Amitha Samarasinghe', zone: 'ZONE 02' },
];

export const wholesaleTms = [
  { id: 'TM01', name: 'N. Nithiyawarman', tmCode: 'DSS008262', regionId: 'R2', districtIds: ['LK-11'], base: 'Colombo Depot' },
  { id: 'TM02', name: 'Sisira Wijesinghe', tmCode: 'DSS003523', regionId: 'R2', districtIds: ['LK-12'], base: 'Gampaha Depot' },
  { id: 'TM03', name: 'P. H. Buddika', tmCode: 'DSS003607', regionId: 'R2', districtIds: ['LK-13', 'LK-91', 'LK-92'], base: 'Kalutara Depot' },
  { id: 'TM04', name: 'Lakmal Jayawansa', tmCode: 'DSS002161', regionId: 'R2', districtIds: ['LK-21', 'LK-22', 'LK-23'], base: 'Kandy Depot' },
  { id: 'TM05', name: 'L. P. Roshan', tmCode: 'DSS001587', regionId: 'R1', districtIds: ['LK-31', 'LK-32', 'LK-33'], base: 'Galle Depot' },
  { id: 'TM06', name: 'Nalaka Kumara', tmCode: 'DSS006135', regionId: 'R1', districtIds: ['LK-61', 'LK-62'], base: 'Kurunegala Depot' },
  { id: 'TM07', name: 'Manoj Lakshitha', tmCode: 'DSS008983', regionId: 'R1', districtIds: ['LK-41', 'LK-42', 'LK-43', 'LK-44', 'LK-45'], base: 'Jaffna Depot' },
  { id: 'TM08', name: 'Thusitha Priyankara', tmCode: 'DSS002253', regionId: 'R1', districtIds: ['LK-51', 'LK-52', 'LK-53'], base: 'Batticaloa Depot' },
  { id: 'TM09', name: 'Imesh Dasanayaka', tmCode: 'DSS008138', regionId: 'R1', districtIds: ['LK-71', 'LK-72'], base: 'Anuradhapura Depot' },
  { id: 'TM10', name: 'Nelson Kumara', tmCode: 'DSS002220', regionId: 'R1', districtIds: ['LK-81', 'LK-82'], base: 'Badulla Depot' },
];

// apiCode = the "sub_channel" value the sub-channel-tm API expects (<channel code>-<main channel 500>)
export const wholesaleSubChannels = [
  { id: 'vansale', name: 'Vansale', apiCode: '552-500' },
  { id: 'distributors', name: 'Distributors', apiCode: '500-500' },
  { id: 'mbo', name: 'MBO', apiCode: '556-500' },
  { id: 'institutional', name: 'Institutional', apiCode: '558-500' },
];

// The MBO and Institutional pages. managerTmCode = the manager's EPF in tm-site (not known yet).
// Site numbers are read from tm-site for managerTmCode, matched by the site code.
export const wholesaleSitePages = [
  {
    id: 'mbo', subChannelId: 'mbo', title: 'MBO', manager: 'Madhushan Adithya', role: 'SM', managerTmCode: null,
    sites: [
      { code: '53801', name: 'RA-MULTI BRANDED OUTLET 1' },
      { code: '53802', name: 'RA-MULTI BRANDED OUTLET 2' },
      { code: '53810', name: 'RA-MULTI BRANDED OUTLET 4' },
    ],
  },
  {
    id: 'institutional', subChannelId: 'institutional', title: 'Institutional Sales', manager: 'Ruvini Wadasinghe', role: 'SM', managerTmCode: null,
    sites: [
      { code: '53805', name: 'RA-OUTSIDE INSTITUTIONAL SALES' },
      { code: '53806', name: 'RA-GIFT VOUCHER SALES' },
    ],
  },
];
