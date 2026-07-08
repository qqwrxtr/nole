import { company } from './content/site';

test('site content is defined', () => {
  expect(company.name).toBe('NOLE Service GmbH');
});
