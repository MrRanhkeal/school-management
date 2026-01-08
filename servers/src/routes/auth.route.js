const { getlist, register, login } = require("../controllers/auth.controller");
const { logError } = require("../utils/logError");
const { validate_token } = require("../jwt/jwt");
try {
    module.exports = (app) => {
        app.get("/api/auth/getlist",validate_token(), getlist);
        app.post("/api/auth/register", register);
        app.post("/api/auth/login", login); 
    }
}
catch (err) {
    logError("auth.route", err);
}