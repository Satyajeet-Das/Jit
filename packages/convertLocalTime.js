const convertLocalTime = (utcISODateString) => {
  const utcDate = new Date(utcISODateString);
  const localDate = new Date(utcDate.getTime() - utcDate.getTimezoneOffset() * 60000);
  return localDate.toISOString().replace('T', ' ').substring(0, 19);
}

module.exports = { convertLocalTime };