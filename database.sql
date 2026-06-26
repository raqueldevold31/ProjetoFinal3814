CREATE DATABASE IF NOT EXISTS series_filmes_db;
USE series_filmes_db;

DROP TABLE IF EXISTS titulos;

CREATE TABLE titulos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(200) NOT NULL,
  tipo ENUM('Filme', 'Série') NOT NULL,
  genero VARCHAR(100) NOT NULL,
  ano INT NOT NULL,
  nota DECIMAL(3,1) DEFAULT 0,
  visto BOOLEAN DEFAULT false,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO titulos (nome, tipo, genero, ano, nota, visto)
VALUES
-- Marvel / Vingadores em ordem cronológica da história
('Capitão América: O Primeiro Vingador', 'Filme', 'Marvel / Super-herói', 2011, 8.0, true),
('Capitã Marvel', 'Filme', 'Marvel / Super-herói', 2019, 7.0, true),
('Homem de Ferro', 'Filme', 'Marvel / Super-herói', 2008, 8.5, true),
('Homem de Ferro 2', 'Filme', 'Marvel / Super-herói', 2010, 7.5, true),
('O Incrível Hulk', 'Filme', 'Marvel / Super-herói', 2008, 7.0, false),
('Thor', 'Filme', 'Marvel / Super-herói', 2011, 7.5, true),
('Os Vingadores', 'Filme', 'Marvel / Super-herói', 2012, 9.0, true),
('Homem de Ferro 3', 'Filme', 'Marvel / Super-herói', 2013, 7.8, true),
('Thor: O Mundo Sombrio', 'Filme', 'Marvel / Super-herói', 2013, 7.0, false),
('Capitão América: O Soldado Invernal', 'Filme', 'Marvel / Super-herói', 2014, 8.6, true),
('Guardiões da Galáxia', 'Filme', 'Marvel / Super-herói', 2014, 8.7, true),
('Guardiões da Galáxia Vol. 2', 'Filme', 'Marvel / Super-herói', 2017, 8.0, true),
('Vingadores: Era de Ultron', 'Filme', 'Marvel / Super-herói', 2015, 8.0, true),
('Homem-Formiga', 'Filme', 'Marvel / Super-herói', 2015, 7.8, true),
('Capitão América: Guerra Civil', 'Filme', 'Marvel / Super-herói', 2016, 8.7, true),
('Viúva Negra', 'Filme', 'Marvel / Super-herói', 2021, 7.4, false),
('Pantera Negra', 'Filme', 'Marvel / Super-herói', 2018, 8.2, true),
('Homem-Aranha: De Volta ao Lar', 'Filme', 'Marvel / Super-herói', 2017, 8.0, true),
('Doutor Estranho', 'Filme', 'Marvel / Super-herói', 2016, 8.1, true),
('Thor: Ragnarok', 'Filme', 'Marvel / Super-herói', 2017, 8.5, true),
('Homem-Formiga e a Vespa', 'Filme', 'Marvel / Super-herói', 2018, 7.8, false),
('Vingadores: Guerra Infinita', 'Filme', 'Marvel / Super-herói', 2018, 9.2, true),
('Vingadores: Ultimato', 'Filme', 'Marvel / Super-herói', 2019, 9.5, true),

-- Harry Potter em ordem de lançamento
('Harry Potter e a Pedra Filosofal', 'Filme', 'Fantasia', 2001, 8.0, true),
('Harry Potter e a Câmara Secreta', 'Filme', 'Fantasia', 2002, 7.8, true),
('Harry Potter e o Prisioneiro de Azkaban', 'Filme', 'Fantasia', 2004, 8.5, true),
('Harry Potter e o Cálice de Fogo', 'Filme', 'Fantasia', 2005, 8.0, true),
('Harry Potter e a Ordem da Fênix', 'Filme', 'Fantasia', 2007, 7.8, true),
('Harry Potter e o Enigma do Príncipe', 'Filme', 'Fantasia', 2009, 7.7, true),
('Harry Potter e as Relíquias da Morte: Parte 1', 'Filme', 'Fantasia', 2010, 7.9, true),
('Harry Potter e as Relíquias da Morte: Parte 2', 'Filme', 'Fantasia', 2011, 8.6, true),

-- Senhor dos Anéis em ordem cronológica da história
('O Hobbit: Uma Jornada Inesperada', 'Filme', 'Fantasia', 2012, 7.8, true),
('O Hobbit: A Desolação de Smaug', 'Filme', 'Fantasia', 2013, 7.8, true),
('O Hobbit: A Batalha dos Cinco Exércitos', 'Filme', 'Fantasia', 2014, 7.4, true),
('O Senhor dos Anéis: A Sociedade do Anel', 'Filme', 'Fantasia', 2001, 9.0, true),
('O Senhor dos Anéis: As Duas Torres', 'Filme', 'Fantasia', 2002, 9.0, true),
('O Senhor dos Anéis: O Retorno do Rei', 'Filme', 'Fantasia', 2003, 9.5, true),

-- Star Wars em ordem cronológica da história
('Star Wars: Episódio I - A Ameaça Fantasma', 'Filme', 'Ficção científica', 1999, 7.0, true),
('Star Wars: Episódio II - Ataque dos Clones', 'Filme', 'Ficção científica', 2002, 7.0, true),
('Star Wars: Episódio III - A Vingança dos Sith', 'Filme', 'Ficção científica', 2005, 8.2, true),
('Han Solo: Uma História Star Wars', 'Filme', 'Ficção científica', 2018, 7.0, false),
('Rogue One: Uma História Star Wars', 'Filme', 'Ficção científica', 2016, 8.0, true),
('Star Wars: Episódio IV - Uma Nova Esperança', 'Filme', 'Ficção científica', 1977, 8.7, true),
('Star Wars: Episódio V - O Império Contra-Ataca', 'Filme', 'Ficção científica', 1980, 9.0, true),
('Star Wars: Episódio VI - O Retorno de Jedi', 'Filme', 'Ficção científica', 1983, 8.5, true),
('Star Wars: Episódio VII - O Despertar da Força', 'Filme', 'Ficção científica', 2015, 7.8, true),
('Star Wars: Episódio VIII - Os Últimos Jedi', 'Filme', 'Ficção científica', 2017, 7.0, false),
('Star Wars: Episódio IX - A Ascensão Skywalker', 'Filme', 'Ficção científica', 2019, 6.8, false),

-- Séries
('Friends', 'Série', 'Comédia', 1994, 9.0, true),
('How I Met Your Mother', 'Série', 'Comédia', 2005, 8.7, true),
('Gilmore Girls', 'Série', 'Drama / Comédia', 2000, 8.5, true),
('The O.C.', 'Série', 'Drama', 2003, 7.8, true),
('Gossip Girl', 'Série', 'Drama', 2007, 7.5, true),
('iZombie', 'Série', 'Comédia / Terror', 2015, 7.8, false),
('Veronica Mars', 'Série', 'Mistério / Drama', 2004, 8.3, true),
('Dark', 'Série', 'Suspense', 2017, 9.0, true),
('The Last of Us', 'Série', 'Drama', 2023, 8.7, false);
