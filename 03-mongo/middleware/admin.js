const {Admin} = require("../db/index");

// Middleware for handling auth
async function adminMiddleware(req, res, next) {
  const username = req.headers.username;
  const password = req.headers.password;
  
  const response = await Admin.findOne({
    username: username,
    password: password,
  })

  response ? next(): res.status(403).send({mgs:"Invalid User"})
}

module.exports = adminMiddleware;
