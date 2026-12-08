import dataRepository from '../repositories/data.repository.js';

export async function getRegions() {
  return dataRepository.getWholesaleRegions();
}

export async function getTms({ regionId }) {
  const tms = await dataRepository.getWholesaleTms();

  return tms.filter((tm) => !regionId || tm.regionId === regionId);
}

export async function getSubChannels() {
  return dataRepository.getWholesaleSubChannels();
}

export async function getRecords({ regionId, tmId, subChannelId, districtId }) {
  const records = await dataRepository.getWholesaleRecords();
  const tms = await dataRepository.getWholesaleTms();

  // records only know their TM, so look up the TM's region
  const regionOfTm = new Map(tms.map((tm) => [tm.id, tm.regionId]));

  return records.filter(
    (r) =>
      (!regionId || regionOfTm.get(r.tmId) === regionId) &&
      (!tmId || r.tmId === tmId) &&
      (!subChannelId || r.subChannelId === subChannelId) &&
      (!districtId || r.districtId === districtId)
  );
}

export async function getSitePages() {
  return dataRepository.getWholesaleSitePages();
}