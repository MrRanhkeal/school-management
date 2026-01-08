const { getlist, create, update, remove } = require("../controllers/role.controller");
const { validate_token } = require("../jwt/jwt");
const { logError } = require("../utils/logError");

try {
    module.exports = (app) => {
        app.get("/api/role/getlist", getlist);
        app.post("/api/role/create", create);
        app.put("/api/role/update", validate_token(), update);
        app.delete("/api/role/delete", validate_token(), remove);
    }
}
catch (err) {
    logError("role.route", err);
}