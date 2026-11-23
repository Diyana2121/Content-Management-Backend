import dataRepository from '../repositories/data.repository.js';

export async function getAllTerritories() {
  return dataRepository.getTerritories();
}