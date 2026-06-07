CREATE TABLE IF NOT EXISTS operation_records (
  id SERIAL PRIMARY KEY,
  module_name VARCHAR(120) NOT NULL,
  owner_name VARCHAR(80) NOT NULL,
  status VARCHAR(40) NOT NULL,
  metric VARCHAR(40) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO operation_records (module_name, owner_name, status, metric)
VALUES ('剧本库与DM管理', '运营组', 'ready', '100%');

CREATE TABLE IF NOT EXISTS dms (
  id SERIAL PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  phone VARCHAR(20),
  avatar_url VARCHAR(255),
  status VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS scripts (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  type VARCHAR(40),
  difficulty VARCHAR(20),
  duration INTEGER,
  player_count INTEGER,
  description TEXT,
  cover_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS dm_availability (
  id SERIAL PRIMARY KEY,
  dm_id INTEGER NOT NULL REFERENCES dms(id) ON DELETE CASCADE,
  day_of_week INTEGER NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(dm_id, day_of_week, start_time, end_time)
);

CREATE TABLE IF NOT EXISTS dm_skills (
  id SERIAL PRIMARY KEY,
  dm_id INTEGER NOT NULL REFERENCES dms(id) ON DELETE CASCADE,
  script_id INTEGER NOT NULL REFERENCES scripts(id) ON DELETE CASCADE,
  proficiency INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(dm_id, script_id)
);

CREATE TABLE IF NOT EXISTS schedules (
  id SERIAL PRIMARY KEY,
  script_id INTEGER NOT NULL REFERENCES scripts(id),
  dm_id INTEGER NOT NULL REFERENCES dms(id),
  schedule_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',
  player_count INTEGER DEFAULT 0,
  max_players INTEGER,
  room_number VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO dms (name, phone, status) VALUES
('老张', '13800138001', 'active'),
('小李', '13800138002', 'active'),
('老王', '13800138003', 'active'),
('阿花', '13800138004', 'active');

INSERT INTO scripts (name, type, difficulty, duration, player_count, description) VALUES
('悬崖边上的根号3', '硬核推理', '困难', 360, 7, '科幻硬核推理本，多重反转'),
('年轮', '情感还原', '中等', 300, 5, '经典情感还原本，口碑极佳'),
('窗边的女人', '恐怖推理', '中等', 240, 6, '南大碎尸案改编，细思极恐'),
('青楼', '欢乐机制', '简单', 240, 7, '古风欢乐机制本，互动性强'),
('死者在幻夜中醒来', '硬核推理', '困难', 420, 7, '罗莱特作品，叙诡天花板');

INSERT INTO dm_availability (dm_id, day_of_week, start_time, end_time) VALUES
(1, 1, '14:00:00', '22:00:00'),
(1, 2, '14:00:00', '22:00:00'),
(1, 3, '18:00:00', '23:00:00'),
(1, 5, '14:00:00', '23:00:00'),
(1, 6, '10:00:00', '23:00:00'),
(1, 0, '10:00:00', '23:00:00'),
(2, 1, '18:00:00', '23:00:00'),
(2, 2, '18:00:00', '23:00:00'),
(2, 3, '18:00:00', '23:00:00'),
(2, 4, '18:00:00', '23:00:00'),
(2, 5, '14:00:00', '23:00:00'),
(2, 6, '10:00:00', '23:00:00'),
(2, 0, '10:00:00', '23:00:00'),
(3, 3, '14:00:00', '22:00:00'),
(3, 4, '14:00:00', '22:00:00'),
(3, 5, '14:00:00', '22:00:00'),
(3, 6, '14:00:00', '22:00:00'),
(3, 0, '14:00:00', '22:00:00'),
(4, 1, '14:00:00', '23:00:00'),
(4, 2, '14:00:00', '23:00:00'),
(4, 4, '14:00:00', '23:00:00'),
(4, 6, '10:00:00', '23:00:00'),
(4, 0, '10:00:00', '23:00:00');

INSERT INTO dm_skills (dm_id, script_id, proficiency) VALUES
(1, 1, 95),
(1, 2, 90),
(1, 5, 85),
(2, 2, 95),
(2, 3, 88),
(2, 4, 92),
(3, 1, 85),
(3, 3, 90),
(3, 5, 95),
(4, 2, 88),
(4, 4, 95),
(4, 1, 80);

INSERT INTO schedules (script_id, dm_id, schedule_date, start_time, end_time, status, player_count, max_players, room_number) VALUES
(1, 1, '2026-06-07', '14:00:00', '20:00:00', 'confirmed', 5, 7, 'A101'),
(2, 2, '2026-06-07', '19:00:00', '24:00:00', 'pending', 3, 5, 'A102'),
(3, 3, '2026-06-08', '14:00:00', '18:00:00', 'confirmed', 6, 6, 'B201');
