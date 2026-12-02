const { v4, v1 } = require('uuid');

const newId = () => v4();
const newTimeId = () => v1();

module.exports = { newId, newTimeId };
