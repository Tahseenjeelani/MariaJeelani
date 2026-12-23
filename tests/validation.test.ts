import test from 'node:test';
import assert from 'node:assert/strict';
import { enquirySchema, conciergeSchema } from '../src/lib/validation';
import { getLocalReply } from '../src/lib/concierge';

const valid = {
  name: 'Sample Person',
  email: 'sample@example.com',
  category: 'website',
  description: 'A sample project description for validation testing.',
};

test('enquiry accepts valid optional fields and trims whitespace', () => {
  const result = enquirySchema.parse({ ...valid, name: '  Sample Person  ', business: '' });
  assert.equal(result.name, 'Sample Person');
  assert.equal(result.business, '');
  assert.equal(result.website, '');
});

test('enquiry rejects invalid email, short descriptions and unknown categories', () => {
  assert.equal(enquirySchema.safeParse({ ...valid, email: 'not-an-email' }).success, false);
  assert.equal(enquirySchema.safeParse({ ...valid, description: 'short' }).success, false);
  assert.equal(enquirySchema.safeParse({ ...valid, category: 'invalid' }).success, false);
});

test('guide validates message length and history', () => {
  assert.equal(conciergeSchema.safeParse({ message: 'Hello' }).success, true);
  assert.equal(conciergeSchema.safeParse({ message: '' }).success, false);
  assert.equal(conciergeSchema.safeParse({ message: 'a'.repeat(1001) }).success, false);
});

test('local guide is explicit about AI and future logistics', () => {
  assert.match(getLocalReply('Is AI connected?'), /not a live AI service/);
  assert.match(getLocalReply('Can I order logistics?'), /not operational/);
  assert.match(getLocalReply('What services do you offer?'), /website development/);
});
