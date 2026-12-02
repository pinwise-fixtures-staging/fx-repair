const uuidv4 = require('uuid/v4');
const uuidv1 = require('uuid/v1');

const newId = () => uuidv4();
const newTimeId = () => uuidv1();

module.exports = { newId, newTimeId };
