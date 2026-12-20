// custom middleware: shows method, url and time of every request
function logger(req, res, next) {
  console.log(
    req.method + " " + req.url + " - " + new Date().toLocaleTimeString()
  );
  next(); // pass the request to the next middleware
}

module.exports = logger;
