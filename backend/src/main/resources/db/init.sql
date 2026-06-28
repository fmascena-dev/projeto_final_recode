-- ============================================================
-- ONU ODS 4 — Educação de Qualidade | Script de inicialização
-- ============================================================

CREATE DATABASE IF NOT EXISTS educacao_ods4
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE educacao_ods4;

-- -------------------------------------------------------------
-- Dados de exemplo para testes
-- -------------------------------------------------------------

INSERT INTO institutions (name, type, address, city, state, website, active)
VALUES
    ('Escola Estadual Prof. João Silva', 'PUBLIC', 'Rua das Flores, 100', 'São Paulo', 'SP', NULL, true),
    ('Instituto Crescer ONG', 'NGO', 'Av. Brasil, 500', 'Rio de Janeiro', 'RJ', 'https://crescer.org.br', true),
    ('Centro Educacional Futura', 'PRIVATE', 'Rua dos Estudantes, 25', 'Belo Horizonte', 'MG', 'https://futura.edu.br', true);

INSERT INTO users (name, email, password, role, active)
VALUES
    ('Admin Sistema', 'admin@educacao.ods4', 'senha123', 'ADMIN', true),
    ('Maria Professora', 'maria@educacao.ods4', 'senha123', 'TEACHER', true),
    ('João Aluno', 'joao@educacao.ods4', 'senha123', 'STUDENT', true),
    ('Ana Aluna', 'ana@educacao.ods4', 'senha123', 'STUDENT', true);

INSERT INTO courses (title, description, category, level, duration_hours, max_students, institution_id, instructor_id, active)
VALUES
    ('Alfabetização Digital', 'Curso de introdução à informática e internet para adultos.', 'TECHNOLOGY', 'BASIC', 40, 30, 1, 2, true),
    ('Matemática Básica', 'Fundamentos de matemática para o ensino fundamental.', 'MATHEMATICS', 'BASIC', 60, 25, 1, 2, true),
    ('Inglês para Iniciantes', 'Curso de língua inglesa para quem está começando do zero.', 'LANGUAGES', 'BASIC', 80, 20, 3, 2, true);

INSERT INTO enrollments (student_id, course_id, status, progress)
VALUES
    (3, 1, 'ACTIVE', 35),
    (3, 2, 'ACTIVE', 10),
    (4, 1, 'ACTIVE', 60),
    (4, 3, 'PENDING', 0);
