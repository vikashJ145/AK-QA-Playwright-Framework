function generateEmail() {
  return `testuser${Date.now()}@gmail.com`;
}

module.exports = { generateEmail };