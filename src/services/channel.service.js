import dataRepository from '../repositories/data.repository.js';

export async function getAllChannels() {
  return dataRepository.getChannels();
}