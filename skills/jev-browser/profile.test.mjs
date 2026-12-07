import assert from 'node:assert/strict';
import test from 'node:test';
import { profileDirectory } from './tab.mjs';

test('Work selects the unique Quanta profile even when Default is blank or personal', () => {
  assert.equal(profileDirectory('work', {
    Default: { name: 'DEX - work', user_name: 'tylerjnewman18@gmail.com' },
    'Profile 2': { name: 'DEX - personal', user_name: '' },
    'Profile 4': { name: 'quantafinance.com', user_name: 'tnewman@quantafinance.com' },
    'Profile 5': { name: 'quantafinance.com', user_name: 'dev@quantafinance.com' },
  }), 'Profile 4');
  assert.equal(profileDirectory('work', {
    Default: { name: 'DEX - work', user_name: '' },
    'Profile 4': { name: 'Tyler', user_name: 'TNewman@QuantaFinance.com' },
  }), 'Profile 4');
});

test('Work still selects Default when it belongs to Quanta', () => {
  assert.equal(profileDirectory('work', {
    Default: { user_name: 'tnewman@quantafinance.com' },
    'Profile 2': { user_name: 'tylerjnewman18@gmail.com' },
  }), 'Default');
});

test('Work refuses missing, blank-only, ambiguous and unsupported Quanta profiles', () => {
  for (const cache of [
    undefined,
    {},
    { Default: { name: 'DEX - work', user_name: '' } },
    { Default: { user_name: 'tylerjnewman18@gmail.com' } },
  ]) {
    assert.throws(() => profileDirectory('work', cache), /found 0/);
  }
  assert.throws(() => profileDirectory('work', {
    Default: { user_name: 'tnewman@quantafinance.com' },
    'Profile 4': { user_name: 'tnewman@quantafinance.com' },
  }), /found 2/);
  assert.throws(() => profileDirectory('work', {
    '../outside': { user_name: 'tnewman@quantafinance.com' },
  }), /unsupported directory/);
});

test('Dev resolves the unique dev@quantafinance.com profile and refuses missing or ambiguous matches', () => {
  assert.equal(profileDirectory('dev', {
    'Profile 3': { name: 'quantafinance.com', user_name: '' },
    'Profile 4': { name: 'quantafinance.com', user_name: 'tnewman@quantafinance.com' },
    'Profile 5': { name: 'quantafinance.com', user_name: 'dev@quantafinance.com' },
  }), 'Profile 5');
  assert.throws(() => profileDirectory('dev', {
    'Profile 3': { name: 'quantafinance.com', user_name: '' },
    'Profile 4': { name: 'quantafinance.com', user_name: 'tnewman@quantafinance.com' },
  }), /found 0/);
  assert.throws(() => profileDirectory('dev', {
    'Profile 3': { user_name: 'dev@quantafinance.com' },
    'Profile 5': { user_name: 'dev@quantafinance.com' },
  }), /found 2/);
  assert.throws(() => profileDirectory('dev', {
    '../outside': { user_name: 'dev@quantafinance.com' },
  }), /unsupported directory/);
});

test('Personal retains Profile 2, refuses Quanta emails on Profile 2, and unknown profiles are rejected', () => {
  assert.equal(profileDirectory('personal'), 'Profile 2');
  assert.equal(profileDirectory('personal', { 'Profile 2': { user_name: '' } }), 'Profile 2');
  assert.equal(profileDirectory('personal', { 'Profile 2': { user_name: 'tylerjnewman18@gmail.com' } }), 'Profile 2');
  for (const email of ['tnewman@quantafinance.com', 'dev@quantafinance.com', 'User@QuantaFinance.COM']) {
    assert.throws(
      () => profileDirectory('personal', { 'Profile 2': { user_name: email } }),
      /refusing personal profile/,
    );
  }
  assert.throws(() => profileDirectory('other'), /unknown profile/);
});
