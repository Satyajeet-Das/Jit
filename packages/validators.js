const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
}

const validateUsername = (username) => {
  return typeof username === 'string' && username.trim().length >= 3 && !/\s/.test(username);
}

module.exports = {
  validateEmail,
  validateUsername
};