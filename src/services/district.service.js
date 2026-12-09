import masters from '../repositories/masters.repository.js';

export async function getAllDistricts() {
  return masters.getDistricts();
}