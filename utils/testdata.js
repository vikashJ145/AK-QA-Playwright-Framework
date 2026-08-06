function generateEmail() {
  const random = Math.floor(Math.random() * 100000);
  return `test${random}@gmail.com`;
}

module.exports = {
  generateEmail
};