import { test } from "../customFixtures/eCommerceFixture"


test(`TC-001: Valid Login test `, {tag: '@smoke'}, async ({ eCommerceLogin }) => {

  test.info().annotations.push(  { type: 'TestCase', description: 'Login test' } );
   await eCommerceLogin.eCommerceLogin("LOGIN_001");
})

test(`TC-002: Invalid Login test `, {tag: '@regression'}, async ({ eCommerceLogin }) => {

  test.info().annotations.push(  { type: 'TestCase', description: 'Invalid Login test' } );
   await eCommerceLogin.eCommerceInvalidLogin("invalidLOGIN_001");
})

test(`TC-003: Invalid Email Login test `, {tag: '@regression'}, async ({ eCommerceLogin }) => {
  test.info().annotations.push(  { type: 'TestCase', description: 'Invalid Email Login test' } );
   await eCommerceLogin.eCommerceInvalidEmailLogin("invalidLOGIN_002");
})

test(`TC-004: Invalid Password Login test `, {tag: '@regression'}, async ({ eCommerceLogin }) => {
  test.info().annotations.push(  { type: 'TestCase', description: 'Invalid Password Login test' } );
   await eCommerceLogin.eCommerceInvalidPasswordLogin("invalidLOGIN_003");
})
