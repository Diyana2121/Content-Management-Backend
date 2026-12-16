import masters from '../repositories/masters.repository.js';
import api from '../repositories/api.repository.js';
import { overallFromMonthly } from '../utils/calc.js';

export async function getCompany() {
  return masters.getCompany();
}

// Company overview: heads of the departments + the overall retail and wholesale achievement
export async function getOverview({ period, year, month }) {
  const [company, retail, wholesale] = await Promise.all([
    masters.getCompany(),
    api.getMainChannelMonthly({ channel: 501, year, month }),
    api.getMainChannelMonthly({ channel: 500, year, month }),
  ]);
  return {
    period, year, month,
    // retail uses the weekday + weekend run rate, wholesale the weekday one
    retail: { ...company.retail, overall: overallFromMonthly(retail, { period, year, month, mode: 'retail' }) },
    wholesale: { ...company.wholesale, overall: overallFromMonthly(wholesale, { period, year, month }) },
  };
}