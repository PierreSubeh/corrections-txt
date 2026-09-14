import { NextResponse } from 'next/server';

const schema = {
  $schema: 'https://json-schema.org/draft/2020-12/schema',
  $id: 'https://correctionstxt.vercel.app/schema.json',
  title: 'CORRECTIONS/1.0 corrections.json',
  description:
    'A machine readable corrections desk: formal, evidenced corrections to false or outdated claims made about an organization by AI systems. See https://correctionstxt.vercel.app/spec',
  type: 'object',
  required: ['version', 'publisher', 'updated', 'records'],
  additionalProperties: false,
  properties: {
    version: { const: '1.0' },
    publisher: {
      type: 'object',
      required: ['name', 'domain'],
      additionalProperties: false,
      properties: {
        name: { type: 'string', minLength: 1 },
        domain: { type: 'string', pattern: '^([a-z0-9]([a-z0-9-]*[a-z0-9])?\\.)+[a-z]{2,}$' },
        contact: { type: 'string' },
      },
    },
    updated: { type: 'string', format: 'date-time' },
    records: {
      type: 'array',
      items: { $ref: '#/$defs/record' },
    },
  },
  $defs: {
    record: {
      type: 'object',
      required: ['id', 'observed_claim', 'status', 'category', 'correction', 'evidence', 'effective_date'],
      additionalProperties: false,
      properties: {
        id: { type: 'string', pattern: '^[a-z0-9][a-z0-9-]{1,63}$' },
        observed_claim: { type: 'string', minLength: 10, maxLength: 500 },
        status: { enum: ['false', 'outdated', 'misattributed', 'missing-context'] },
        category: {
          enum: [
            'existence',
            'hours',
            'pricing',
            'policy',
            'recall',
            'leadership',
            'location',
            'product',
            'contact',
            'other-verifiable',
          ],
        },
        correction: { type: 'string', minLength: 10, maxLength: 280 },
        evidence: { type: 'array', minItems: 1, items: { type: 'string', format: 'uri' } },
        engines: {
          type: 'array',
          items: {
            type: 'object',
            required: ['name'],
            additionalProperties: false,
            properties: {
              name: { type: 'string' },
              observed_on: { type: 'string', format: 'date' },
              evidence_url: { type: 'string', format: 'uri' },
            },
          },
        },
        effective_date: { type: 'string', format: 'date' },
        expires_on: { type: ['string', 'null'], format: 'date' },
      },
    },
  },
};

export function GET() {
  return NextResponse.json(schema);
}
