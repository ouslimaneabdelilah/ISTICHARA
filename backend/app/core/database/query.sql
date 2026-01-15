CREATE TABLE Avocats(
id int AUTO_INCREMENT PRIMARY KEY,
    name varchar(50) not null,
    specialite ENUM("Droit pénal", "civil", "famille", "affaires"),
    anne_des_experience int NOT NULL,
    consultation_en_ligne bool DEFAULT true,
    id_ville int,
    FOREIGN KEY (id_ville) REFERENCES villes(id) ON DELETE set NULL
)

CREATE TABLE huissiers(
id int AUTO_INCREMENT PRIMARY KEY,
    name varchar(50) not null,
    types_actes ENUM("signification", "exécution", "constats"),
    anne_des_experience int NOT NULL,
    consultation_en_ligne bool DEFAULT true,
        id_ville int,

        FOREIGN KEY (id_ville) REFERENCES villes(id) ON DELETE set NULL

)

create table users(
id int AUTO_INCREMENT PRIMARY KEY,
    name varchar(50) not null,
    email varchar(255) UNIQUE not null,
    role ENUM("admin","avocat","huissier"),
    password varchar(255) not null 
)

