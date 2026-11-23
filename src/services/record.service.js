import dataRepository from '../repositories/data.repository.js';

export async function getRecords({ territoryId, channelId, districtId }) {
  const records = await dataRepository.getRecords();

  return records.filter(
    (r) =>
      (!territoryId || r.tmId === territoryId) &&
      (!channelId || r.channelId === channelId) &&
      (!districtId || r.districtId === districtId)
  );
}