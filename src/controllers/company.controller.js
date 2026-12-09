import * as companyService from '../services/company.service.js';
import { sendOne } from '../utils/respond.js';
import { withPeriod } from '../utils/period.js';

export async function getCompany(req, res) {
  sendOne(res, await companyService.getCompany());
}

export const getOverview = withPeriod(async (req, res, params) => {
  sendOne(res, await companyService.getOverview(params));
});