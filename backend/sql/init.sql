-- Crear base de datos
IF DB_ID('KanbanDb') IS NULL
BEGIN
    CREATE DATABASE KanbanDb;
END

USE KanbanDb;

-- Tabla de usuarios
IF OBJECT_ID('dbo.Users', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.Users
    (
        Id INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        Email NVARCHAR(200) NOT NULL UNIQUE,
        PasswordHash NVARCHAR(256) NOT NULL,
        Role INT NOT NULL
    );
END

-- Tabla de tareas Kanban
IF OBJECT_ID('dbo.Tasks', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.Tasks
    (
        Id INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        Title NVARCHAR(200) NOT NULL,
        Description NVARCHAR(MAX) NULL,
        Status INT NOT NULL,
        CreatedAt DATETIME2 NOT NULL DEFAULT (SYSUTCDATETIME())
    );
END

-- Usuario administrador por defecto
IF NOT EXISTS (SELECT 1 FROM dbo.Users WHERE Email = 'doc_js_galindofesc.edu.co')
BEGIN
    INSERT INTO dbo.Users (Email, PasswordHash, Role)
    VALUES (
        'doc_js_galindofesc.edu.co',
        -- Hash SHA256 de '0123456789' en Base64: 75K3eLr+dx6JJFuJ7LwIpEpOFmwGZZkRiB84PURz6U8=
        'hNiYd/DUBB77a/kaFvAkjy/Vc+avBcGflr7bn4gveII=',
        1 -- Admin
    );
END


