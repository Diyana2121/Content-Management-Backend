import dataRepository from '../repositories/data.repository.js';

export async function getTerritories() {
  return dataRepository.getRetailTerritories();
}

export async function getChannels() {
  return dataRepository.getRetailChannels();
}

export async function getRecords({ territoryId, channelId, districtId }) {
  const records = await dataRepository.getRetailRecords();

  return records.filter(
    (r) =>
      (!territoryId || r.tmId === territoryId) &&
      (!channelId || r.channelId === channelId) &&
      (!districtId || r.districtId === districtId)
  );
}