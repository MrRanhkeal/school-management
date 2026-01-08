const jwt = require("jsonwebtoken");
const config = require("../utils/config");
const { logError } = require("../utils/helper"); 
exports.validate_token = () => {
    try {
        return (req, res, next) => {
            var authorization = req.headers.authorization; //token from client
            var token_from_client = null;
            if (authorization != null && authorization != "") {
                token_from_client = authorization.split(" "); //authori : Bearer token "13fasd6f4a6dsfsadfiowero3u4r09eru0[9uf]"
                token_from_client = token_from_client[1]; //get only access token

            }
            if (token_from_client == null) {
                res.status(401).send({
                    message: "unauthorized",
                    error: "no token found"
                })
            }
            else {
                //verify jwt
                jwt.verify(
                    token_from_client,
                    config.config.token.access_token_key,
                    (error, result) => {
                        if (error) {
                            res.status(401).send({
                                message: "Unauthorized",
                                error: "invalid token",
                                success: false
                            });
                        } else {
                            // normalize request context for downstream handlers
                            req.current_id = result?.data?.profile?.id;
                            // backwards compatibility: many controllers reference req.auth
                            req.auth = result?.data?.profile;
                            // preferred alias for the signed-in user
                            req.profile = result?.data?.profile;
                            // normalized permission object from token payload
                            // login sets `permission` on payload; keep both spellings for safety
                            req.permission = result?.data?.permission;
                            req.permision = result?.data?.permission; // legacy typo compatibility
                            next(); // continue controller
                        }
                    }
                ); 
            }
        }
    }
    catch (error) {
        logError("auth.validate_token", error, res);
        res.status(401).send({
            message: "unauthorized",
            error: "invalid token"
        })
    }
};

//generate access token_key
exports.getAccessToken = async (paramData) => {
    const access_token = await jwt.sign({
        data: paramData
    },
        config.config.token.access_token_key, {
        expiresIn: "12h"
    });
    return access_token;
}


