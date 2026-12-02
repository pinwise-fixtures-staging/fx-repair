const uuid = require('uuid');
const { newId } = require('./ids');

// The default export was callable in uuid 3: uuid() made a v4 id.
const newOrder = (items) => ({ id: newId(), ref: uuid(), items });

module.exports = { newOrder };
