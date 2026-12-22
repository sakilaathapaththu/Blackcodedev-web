import { VisitCounter } from '../models/VisitCounter.js';

const SITE = 'site';

/** GET /api/visits — public: current total, without counting. */
export async function getVisits(_req, res) {
  const counter = await VisitCounter.findById(SITE).lean();
  res.set('Cache-Control', 'no-store');
  res.json({ count: counter?.count ?? 0 });
}

/** POST /api/visits — public: count one visit and return the new total. */
export async function recordVisit(_req, res) {
  const counter = await VisitCounter.findByIdAndUpdate(
    SITE,
    { $inc: { count: 1 } },
    { new: true, upsert: true },
  ).lean();
  res.json({ count: counter.count });
}
