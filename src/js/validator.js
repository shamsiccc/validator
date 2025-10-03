export default class Validator {
  validateUsername(username) {
    const validChars = /^[a-zA-Z0-9_-]+$/.test(username);
    if (!validChars) {
      return false;
    }

    const invalidStart = /^[0-9_-]/.test(username);
    if (invalidStart) {
      return false;
    }

    const invalidEnd = /[0-9_-]$/.test(username);
    if (invalidEnd) {
      return false;
    }

    const threeDigitsInRow = /\d{4,}/.test(username);
    if (threeDigitsInRow) {
      return false;
    }

    return true;
  }
}