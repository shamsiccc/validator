import Validator from './validator';

// Пример использования
const validator = new Validator();

// Тестовые примеры
const testUsernames = [
  'john_doe-123',
  'user-name',
  'test_user123',
  '123username',
  'username123',
  'user1234name',
  'user@name',
  'user name',
  'a',
  'test123',
];

console.log('Username Validation Results:');
testUsernames.forEach((username) => {
  const isValid = validator.validateUsername(username);
  console.log(`${username}: ${isValid ? 'VALID' : 'INVALID'}`);
});

export default validator;

import sum from './basic';

console.log('worked');

console.log(sum([1, 2]));
