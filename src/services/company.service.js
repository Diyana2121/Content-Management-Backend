import dataRepository from '../repositories/data.repository.js';

export async function getCompany() {
  return dataRepository.getCompany();
}