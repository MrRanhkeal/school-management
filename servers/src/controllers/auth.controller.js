const { db, logError } = require("../utils/helper");
const bcrypt = require("bcrypt");
const { getAccessToken } = require("../jwt/jwt");

//getlist
exports.getlist = async (req, res) => {
    try {
        let sql =
            `select
                u.id,
                u.role_id, 
                u.name, 
                u.username, 
                u.create_by, 
                u.is_active, 
                r.name as role_name 
            from users u 
            inner join roles r on u.role_id = r.id`;
        const [list] = await db.query(sql);
        const [role] = await db.query("select id as value, name as label from roles");
        res.json({
            data: list,
            roles: role,
            message: "success"
        })
    }
    catch (error) {
        logError("auth.getlist", error, res);
    }
};
//register
exports.register = async (req, res) => {
    try {
        const { password, role_id, name, username, is_active, create_by } = req.body;

        // Validate required fields
        if (!password || !role_id || !name || !username) {
            return res.status(400).json({
                error: true,
                message: "Missing required fields"
            });
        }
        //ceck username exist
        const checkSql = `SELECT id FROM users WHERE name = :name OR username = :username LIMIT 1`;
        const [existingUsers] = await db.query(checkSql, { name, username });

        if (existingUsers.length > 0) {
            return res.status(400).json({
                error: true,
                message: "Username or name combination already exists"
            });
        }
        const hashedPassword = bcrypt.hashSync(password, 10);

        const InsertSql = `INSERT INTO users (  
            role_id,
            name,
            username,
            password,
            is_active,
            create_by 
        ) VALUES (  
            :role_id,
            :name,
            :username,
            :password,
            :is_active,
            :create_by
        )`;

        const [result] = await db.query(InsertSql, {
            role_id,
            name,
            username,
            password: hashedPassword,
            is_active: is_active ?? 1, // Default to active if not specified
            create_by: create_by || 'system' // Default to system if not specified
        });

        res.json({
            data: { id: result.insertId, username, name },
            message: "User registered successfully",
            error: false
        });
    } catch (error) {
        logError("auth.register", error, res);
        res.status(500).json({
            message: "Failed to register user",
            error: true
        });
    }
};
//login
exports.login = async (req, res) => {
    try {
        let { username, password } = req.body;
        let sql =
            " select " +
            " u.*," +
            " r.name as role_name," +
            " r.permission as role_permission" +
            " from users u " +
            " inner join roles r on u.role_id = r.id" +
            " where u.username=:username ";

        let [data] = await db.query(sql, { username: username });
        if (data.length == 0) {
            res.json({
                error: {
                    message: "ឈ្មោះអ្នកប្រើប្រាស់មិនមាន, សូមព្យាយាមម្តងទៀត!"
                }, //pro data
            });
            return;
        }
        else {
            let dbPassword = data[0].password;
            let isMatch = bcrypt.compareSync(password, dbPassword); //this compare true and false pass
            if (!isMatch) {
                res.json({
                    error: {
                        message: "ពាក្យសម្ងាត់មិត្រឹមត្រូវ, សូមព្យាយាមម្តងទៀត!"
                    }, //pro data
                });
                return;
            }
            else {
                delete data[0].password;
                // Build dynamic permission from roles table
                const roleName = data[0].role_name;
                const rolePermRaw = data[0].role_permission; // may be JSON string or 'all' or null
                let permissionObj = null;
                if (roleName === 'Admin') {
                    permissionObj = { all: true };
                    // surface this indicator on profile for frontend's quick check
                    data[0].permission = 'all';
                } else {
                    try {
                        if (rolePermRaw === 'all') {
                            permissionObj = { all: true };
                            data[0].permission = 'all';
                        } else if (rolePermRaw) {
                            const parsed = typeof rolePermRaw === 'string' ? JSON.parse(rolePermRaw) : rolePermRaw;
                            if (parsed === 'all') {
                                permissionObj = { all: true };
                                data[0].permission = 'all';
                            } else if (parsed && parsed.all === true) {
                                permissionObj = { all: true };
                                data[0].permission = 'all';
                            } else if (parsed && typeof parsed === 'object') {
                                permissionObj = parsed;
                            }
                        }
                    } catch (e) {
                        // ignore parse errors and fallback below
                    }
                    if (!permissionObj) {
                        // default minimal permission for non-admin
                        permissionObj = { pos: true, order: true, customer: true };
                    }
                }
                let obj = {
                    profile: data[0],
                    permission: permissionObj
                }
                res.json({
                    message: "login successfully",
                    ...obj, // include profile and permission in payload
                    // get token
                    access_token: await getAccessToken(obj)
                });
                return;
            }
        }
    }
    catch (error) {
        logError("auth.login", error, res);
    }
};