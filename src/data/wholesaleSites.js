// Format: [code, subChannelId]   subChannelId: vansale | distributors | mbo | institutional
const ROWS = [
  // ['53001', 'vansale'], // SITE NAME
];

export default ROWS.map(([code, subChannelId]) => ({ code, subChannelId }));