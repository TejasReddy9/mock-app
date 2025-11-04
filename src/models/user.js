var mongoose = require('mongoose');
var user = new mongoose.Schema({
  email: String,
  password: String,
});

module.exports = mongoose.model('user', user);
