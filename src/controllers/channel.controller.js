import * as channelService from '../services/channel.service.js';

export async function listChannels(req, res) {
  const data = await channelService.getAllChannels();
  res.json({ success: true, count: data.length, data });
}