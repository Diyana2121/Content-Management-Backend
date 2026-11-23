import dataRepository from '../repositories/data.repository.js';

export async function getAllDistricts() {
  return dataRepository.getDistricts();
}