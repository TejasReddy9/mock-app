// require('dotenv').config();
var { config } = require('./config/env');
var connectDB = require('./config/db').connectDB;

var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
// var logger = require('morgan');
// var mongoose = require('mongoose');
const bodyParser = require('body-parser');
const { logger, httpLogger } = require('./config/logger');
// import Routers
var loginRouter = require('./routes/login');
var projectsRouter = require('./routes/projects');

var app = express();

connectDB(); // mongodb connection
// Mongodb integration
// uri = process.env.MONGO_URI;
// conn_str = uri
//   .replace('<user>', encodeURIComponent(process.env.MONGO_USER))
//   .replace('<password>', encodeURIComponent(process.env.MONGO_PWD));
// mongoose.connect(conn_str);
// mongoose.set('debug', (collectionName, method, query, doc) => {
//   console.log(`${collectionName}.${method}`, JSON.stringify(query), doc);
// });

// const connection = mongoose.connection;
// connection.once('open', function () {
//   console.log('Connection established successfully to ', process.env.MONGO_URI);
// });

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(httpLogger);
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', loginRouter);
app.use('/projects', projectsRouter);

logger.info(`App initialized in ${config.env} mode`);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
