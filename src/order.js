const { v4 } = require('uuid');
const { newId } = require('./ids');

// uuid 14 has no default export; use the named v4 export for random ids.
const newOrder = (items) => ({ id: newId(), ref: v4(), items });

module.exports = { newOrder };
