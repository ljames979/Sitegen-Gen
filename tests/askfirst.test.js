const test = require('node:test');
const assert = require('node:assert');
const askfirst = require('../askfirst');

test('fixed questions ask only what the form leaves out, 3 or 4 of them', () => {
  const none = askfirst.localQuestions({ business_type: 'dog groomer' });
  assert.deepEqual(none.map(q => q.about), ['services', 'action', 'areas', 'apart']);
  const most = askfirst.localQuestions({ business_type: 'dog groomer', services_list: 'Full groom', city: 'Kissimmee', specialties: 'Gentle', weekday_hours: '8-5' });
  assert.deepEqual(most.map(q => q.about), ['action', 'customers', 'other']);
  assert.deepEqual(none[1].choices, askfirst.ACTION_CHOICES);
});

test('AI questions are checked: known topics, no photo or review questions, fixed ones top up to 3', async () => {
  const reply = JSON.stringify({ questions: [
    { about: 'services', q: 'Do you groom cats as well as dogs?', hint: 'Yes / no' },
    { about: 'services', q: 'A second services question that should be dropped?' },
    { about: 'other', q: 'Can you send photos of your shop?' },
    { about: 'weird', q: 'Do you come to the house or do people bring the dog in?' }
  ] });
  const got = await askfirst.questions({ business_type: 'dog groomer' }, { complete: async () => reply });
  assert.equal(got.how, 'ai');
  assert.deepEqual(got.questions.map(q => q.about), ['services', 'other', 'action']);
  assert.equal(got.questions[0].q, 'Do you groom cats as well as dogs?');
  assert.deepEqual(got.questions.map(q => q.id), ['q1', 'q2', 'q3']);
  const fallback = await askfirst.questions({ business_type: 'dog groomer' }, { complete: async () => 'no json' });
  assert.equal(fallback.how, 'basic'); assert.equal(fallback.questions.length, 4);
});

test('answers fill the blanks (typed details win), pick the main button and become notes', () => {
  const body = { business_type: 'plumber', specialties: 'Family run.', service_areas: '' };
  const answers = askfirst.parseAnswers(JSON.stringify([
    { about: 'services', q: 'Which services?', a: 'Drain cleaning, Water heaters | $900' },
    { about: 'areas', q: 'Which towns?', a: 'Kissimmee, St. Cloud and Celebration, FL' },
    { about: 'apart', q: 'Different?', a: 'We wear shoe covers.' },
    { about: 'action', q: 'First?', a: 'call' },
    { about: 'customers', q: 'Who?', a: '' }
  ]));
  assert.equal(answers.length, 4, 'the empty answer is dropped');
  const r = askfirst.applyAnswers(body, answers);
  assert.equal(body.services_list, 'Drain cleaning\nWater heaters | $900');
  assert.equal(body.service_areas, 'Kissimmee, St. Cloud, Celebration');
  assert.equal(body.city, 'Kissimmee, FL');
  assert.equal(body.specialties, 'Family run. We wear shoe covers.');
  assert.equal(r.action, 'Call');
  assert.match(r.notes, /Q: Which towns\?\nA: Kissimmee/);
  const typed = { services_list: 'Mine' }; askfirst.applyAnswers(typed, answers);
  assert.equal(typed.services_list, 'Mine');
  assert.deepEqual(askfirst.parseAnswers('not json'), []);
  assert.deepEqual(askfirst.actionButton('Call'), { ctaText: 'Call us', ctaLink: '#contact' });
  assert.deepEqual(askfirst.actionButton('Get a quote'), { ctaText: 'Get a quote', ctaLink: '#contact' });
  assert.equal(askfirst.actionButton('Dance'), null);
});
