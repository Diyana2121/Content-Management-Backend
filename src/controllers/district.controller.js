import * as districtService from '../services/district.service.js';
import { sendList } from '../utils/respond.js';

export async function listDistricts(req, res) {
  const data = await districtService.getAllDistricts();
  sendList(res, data);
}