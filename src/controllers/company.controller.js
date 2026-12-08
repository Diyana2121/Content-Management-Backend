import * as companyService from '../services/company.service.js';
import { sendOne } from '../utils/respond.js';

export async function getCompany(req, res) {
  const data = await companyService.getCompany();
  sendOne(res, data);
}