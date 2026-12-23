// Dmaap sends visitors to a new version only after this answers with a status below 400.
export const dynamic = 'force-dynamic';

export function GET() {
  return Response.json({ status: 'ok' });
}
