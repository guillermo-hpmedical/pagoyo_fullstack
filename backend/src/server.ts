import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';

/**
 * Prototype backend for PagoYo multi‑currency exchange.
 *
 * This Express server exposes REST endpoints for user registration, KYC submission,
 * ACH deposit, FX quotes, swaps, withdrawals and basic admin operations such as
 * managing FX pairs, fees and limits.  All data is stored in memory for demonstration
 * purposes.  In production you should replace these stores with a proper database
 * and implement authentication/authorization, error handling and security controls.
 */

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(bodyParser.json());

/**
 * FX pair definition.  A pair is keyed by "base/quote" (e.g. "USD/BOB").  The
 * sourceType indicates where the base price comes from (manual, oracle, dex or
 * feed).  spreadBps and markupFixed are used to compute the effective price.
 */
interface FxPair {
  id: string;
  base: string;
  quote: string;
  sourceType: string;
  spreadBps: number;
  markupFixed: number;
  floor?: number;
  ceil?: number;
  ttl?: number;
  price?: number;
  expiry?: number;
}

// In‑memory stores
const fxPairs: Record<string, FxPair> = {};
const feesConfig: any[] = [];
const limitsConfig: any[] = [];

/**
 * Compute the effective price for a pair.  If a manual override is set and
 * has not expired, use that price.  Otherwise take a constant base price
 * (hardcoded to 6.96 for USD/BOB) and apply the configured spread and markup.
 * Clamp the price within floor/ceil if provided.
 */
function computePrice(pair: FxPair): number {
  const now = Date.now();
  if (pair.price && pair.expiry && now < pair.expiry) {
    return pair.price;
  }
  const basePrice = 6.96; // default USD/BOB reference; extend with oracle/Dex later
  const spread = (basePrice * pair.spreadBps) / 10000;
  let price = basePrice + spread + pair.markupFixed;
  if (pair.floor !== undefined && price < pair.floor) price = pair.floor;
  if (pair.ceil !== undefined && price > pair.ceil) price = pair.ceil;
  return price;
}

/**
 * POST /auth/signup
 *
 * Register a new user.  In this mock implementation it simply returns a
 * generated UUID.  Real implementations would include email/phone validation,
 * password hashing and user record persistence.
 */
app.post('/auth/signup', (req, res) => {
  const userId = uuidv4();
  res.json({ userId, message: 'Signup successful (mock)' });
});

/**
 * POST /kyc/submit
 *
 * Submit KYC documents.  This mock implementation accepts any submission and
 * immediately approves the KYC request.  Replace this with calls to a real
 * provider (Veriff/Onfido/Sumsub/etc.) and store the KYC status in a database.
 */
app.post('/kyc/submit', (req, res) => {
  const { userId } = req.body;
  res.json({ userId, status: 'approved' });
});

/**
 * POST /ach/deposit
 *
 * Simulate an ACH deposit from a bank account.  In this mock the deposit
 * completes instantly and credits USDC as the on‑chain representation.  Real
 * implementations must handle bank rails, settlement windows and callbacks.
 */
app.post('/ach/deposit', (req, res) => {
  const { userId, amount } = req.body;
  res.json({ userId, amount, token: 'USDC', message: 'Deposit completed (mock)' });
});

/**
 * GET /rates/quote
 *
 * Retrieve a quote for a given FX pair.  Clients supply `pair` (e.g. "USDC/BOB")
 * and `qty` as query parameters.  The server returns the computed price and
 * estimated fee.  Quotes expire after a TTL (configured per pair) but this
 * prototype always returns a TTL of 60 seconds.
 */
app.get('/rates/quote', (req, res) => {
  const pairId = req.query.pair as string;
  const qty = parseFloat((req.query.qty as string) || '1');
  const fx = fxPairs[pairId];
  if (!fx) {
    return res.status(404).json({ error: 'Pair not found' });
  }
  const price = computePrice(fx);
  const fee = (fx.spreadBps / 10000) * qty;
  res.json({ price, fee, ttl: fx.ttl || 60 });
});

/**
 * POST /swap
 *
 * Execute a currency swap from the base to the quote currency.  In this mock
 * implementation it calculates the output amount using the computed price and
 * does not update any balances.  Real implementations must check balances,
 * enforce limits and write atomic ledger entries.
 */
app.post('/swap', (req, res) => {
  const { pair, qty } = req.body;
  const fx = fxPairs[pair];
  if (!fx) {
    return res.status(404).json({ error: 'Pair not found' });
  }
  const price = computePrice(fx);
  const input = parseFloat(qty);
  const output = input * price;
  const fee = (fx.spreadBps / 10000) * input;
  res.json({ pair, qtyIn: input, qtyOut: output, rate: price, fee, message: 'Swap executed (mock)' });
});

/**
 * POST /withdraw/usd
 *
 * Initiate a withdrawal of USD back to the user's bank account.  Here we
 * simply return a mock response.  Real logic must burn any synthetic tokens,
 * orchestrate the ACH payout and update the ledger accordingly.
 */
app.post('/withdraw/usd', (req, res) => {
  const { userId, amount } = req.body;
  res.json({ userId, amount, message: 'USD withdrawal initiated (mock)' });
});

/**
 * POST /withdraw/bob
 *
 * Initiate a withdrawal of BOB (phase 1.5).  For now this returns a mock
 * response only.  Integrate with local payment rails for real payouts.
 */
app.post('/withdraw/bob', (req, res) => {
  const { userId, amount } = req.body;
  res.json({ userId, amount, message: 'BOB withdrawal initiated (mock)' });
});

// -----------------------------------------------------------------------------
// Admin endpoints
//
// These routes allow administrators to configure FX pairs, fee schedules and
// transaction limits.  In a real system you should protect them with
// authentication and authorization mechanisms.
// -----------------------------------------------------------------------------

/**
 * POST /admin/fx/pair
 *
 * Create or update an FX pair.  Clients should provide base, quote, sourceType
 * (manual/oracle/dex/feed), spreadBps, markupFixed and optional floor/ceil/ttl.
 */
app.post('/admin/fx/pair', (req, res) => {
  const { base, quote, sourceType = 'manual', spreadBps = 0, markupFixed = 0, floor, ceil, ttl } = req.body;
  const id = `${base}/${quote}`;
  fxPairs[id] = {
    id,
    base,
    quote,
    sourceType,
    spreadBps,
    markupFixed,
    floor,
    ceil,
    ttl
  };
  res.json({ message: 'Pair created/updated', pair: fxPairs[id] });
});

/**
 * PUT /admin/fx/source
 *
 * Change the source type of a pair.  For example switch from manual pricing
 * to oracle or DEX quoting.  Additional parameters may be provided but are
 * ignored in this mock implementation.
 */
app.put('/admin/fx/source', (req, res) => {
  const { pair, sourceType } = req.body;
  const fx = fxPairs[pair];
  if (!fx) {
    return res.status(404).json({ error: 'Pair not found' });
  }
  fx.sourceType = sourceType;
  res.json({ message: 'Source updated', pair: fx });
});

/**
 * POST /admin/fx/override
 *
 * Manually override the price for an FX pair for a limited time (ttl seconds).
 */
app.post('/admin/fx/override', (req, res) => {
  const { pair, price, ttl } = req.body;
  const fx = fxPairs[pair];
  if (!fx) {
    return res.status(404).json({ error: 'Pair not found' });
  }
  fx.price = price;
  fx.expiry = Date.now() + (ttl || 60) * 1000;
  res.json({ message: 'Override set', pair: fx });
});

/**
 * PUT /admin/fees
 *
 * Define or update fee schedules.  Each call appends a new fee definition to
 * the list.  A more sophisticated system would allow editing existing fees.
 */
app.put('/admin/fees', (req, res) => {
  const { pair, channel, tier, bps, min } = req.body;
  feesConfig.push({ pair, channel, tier, bps, min });
  res.json({ message: 'Fees updated', fees: feesConfig });
});

/**
 * PUT /admin/limits
 *
 * Define or update transaction limits based on KYC level.  Each call appends
 * a new limit definition to the list.
 */
app.put('/admin/limits', (req, res) => {
  const { kycLevel, dailyUsd, monthlyUsd, perTxMin, perTxMax } = req.body;
  limitsConfig.push({ kycLevel, dailyUsd, monthlyUsd, perTxMin, perTxMax });
  res.json({ message: 'Limits updated', limits: limitsConfig });
});

/**
 * POST /admin/pause
 *
 * Pause trading on a given pair by setting its TTL to 0.  This is a crude
 * mechanism for demonstration; in production you would have a status flag.
 */
app.post('/admin/pause', (req, res) => {
  const { pair } = req.body;
  const fx = fxPairs[pair];
  if (!fx) {
    return res.status(404).json({ error: 'Pair not found' });
  }
  fx.ttl = 0;
  res.json({ message: 'Pair paused', pair: fx });
});

// Start the server
app.listen(port, () => {
  console.log(`PagoYo backend listening on port ${port}`);
});
