import Validator from '../validator.js';

describe('Validator', () => {
  let validator;

  beforeEach(() => {
    validator = new Validator();
  });

  test('should return true for valid username', () => {
    expect(validator.validateUsername('john_doe')).toBe(true);
    expect(validator.validateUsername('user-name')).toBe(true);
    expect(validator.validateUsername('test_user')).toBe(true);
    expect(validator.validateUsername('a-b_c')).toBe(true);
    expect(validator.validateUsername('User123Name')).toBe(true);
    expect(validator.validateUsername('test123test')).toBe(true);
  });

  test('should return false for username with invalid characters', () => {
    expect(validator.validateUsername('user@name')).toBe(false);
    expect(validator.validateUsername('user name')).toBe(false);
    expect(validator.validateUsername('user.name')).toBe(false);
    expect(validator.validateUsername('user+name')).toBe(false);
    expect(validator.validateUsername('Иван')).toBe(false);
  });

  test('should return false for username starting with invalid characters', () => {
    expect(validator.validateUsername('123username')).toBe(false);
    expect(validator.validateUsername('-username')).toBe(false);
    expect(validator.validateUsername('_username')).toBe(false);
    expect(validator.validateUsername('1username')).toBe(false);
  });

  test('should return false for username ending with invalid characters', () => {
    expect(validator.validateUsername('username123')).toBe(false);
    expect(validator.validateUsername('username-')).toBe(false);
    expect(validator.validateUsername('username_')).toBe(false);
    expect(validator.validateUsername('username1')).toBe(false);
  });

  test('should return false for username with more than three digits in a row', () => {
    expect(validator.validateUsername('user1234name')).toBe(false);
    expect(validator.validateUsername('test12345')).toBe(false);
    expect(validator.validateUsername('123456789')).toBe(false);
  });

  test('should return true for username with exactly three digits in a row (but not at start/end)', () => {
    expect(validator.validateUsername('user123name')).toBe(true);
    expect(validator.validateUsername('test123test')).toBe(true);
  });

  test('should return false for username with three digits at start or end', () => {
    expect(validator.validateUsername('123username')).toBe(false); // начинается с цифр
    expect(validator.validateUsername('username123')).toBe(false); // заканчивается цифрами
  });

  test('should handle edge cases', () => {
    expect(validator.validateUsername('')).toBe(false);
    expect(validator.validateUsername('a')).toBe(true);
    expect(validator.validateUsername('1')).toBe(false);
    expect(validator.validateUsername('-')).toBe(false);
    expect(validator.validateUsername('_')).toBe(false);
    expect(validator.validateUsername('a1')).toBe(false); // заканчивается цифрой
    expect(validator.validateUsername('1a')).toBe(false); // начинается с цифры
  });
});