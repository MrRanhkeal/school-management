CREATE TABLE `roles` (
    id int NOT NULL AUTO_INCREMENT,
    name varchar(50) NOT NULL,
    permission json DEFAULT NULL, -- use json parse allow multiple permissions
    created_at timestamp NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE users (
    id int NOT NULL AUTO_INCREMENT,
    role_id int DEFAULT '2',
    name varchar(120) NOT NULL,
    username varchar(120) NOT NULL,
    password varchar(120) NOT NULL,
    is_active tinyint(1) DEFAULT '1',
    create_by varchar(120) DEFAULT NULL, -- auth.username
    create_at timestamp NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY role_id (role_id),
    CONSTRAINT users_ibfk_1 FOREIGN KEY (role_id) REFERENCES roles (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;