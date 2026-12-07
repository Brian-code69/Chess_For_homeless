-- Migración 002 · Esquema relacional de Chess for Homeless (H10.2)

CREATE TABLE player_profiles (
  id              integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  display_name    text        NOT NULL UNIQUE CHECK (char_length(trim(display_name)) BETWEEN 1 AND 60),
  preferred_depth integer     NOT NULL DEFAULT 3 CHECK (preferred_depth BETWEEN 1 AND 8),
  preferred_side  text        NOT NULL DEFAULT 'white' CHECK (preferred_side IN ('white', 'black')),
  created_at      timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE games (
  id           integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  player_id    integer     NOT NULL REFERENCES player_profiles(id) ON DELETE CASCADE,
  status       text        NOT NULL DEFAULT 'in_progress'
                           CHECK (status IN ('in_progress', 'checkmate', 'stalemate', 'draw', 'aborted')),
  ai_side      text        NOT NULL CHECK (ai_side IN ('white', 'black')),
  search_depth integer     NOT NULL DEFAULT 3 CHECK (search_depth BETWEEN 1 AND 8),
  fen          text        NOT NULL CHECK (char_length(trim(fen)) > 0),
  result       text        CHECK (result IS NULL OR result IN ('1-0', '0-1', '1/2-1/2')),
  created_at   timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE moves (
  id         integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  game_id    integer     NOT NULL REFERENCES games(id) ON DELETE CASCADE,
  ply_number integer     NOT NULL CHECK (ply_number >= 1),
  san        text        NOT NULL CHECK (char_length(trim(san)) BETWEEN 1 AND 16),
  uci        text        NOT NULL CHECK (char_length(trim(uci)) BETWEEN 4 AND 5),
  fen_after  text        NOT NULL CHECK (char_length(trim(fen_after)) > 0),
  played_at  timestamptz NOT NULL DEFAULT now(),
  UNIQUE (game_id, ply_number)
);

CREATE TABLE engine_evaluations (
  id            integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  move_id       integer     NOT NULL UNIQUE REFERENCES moves(id) ON DELETE CASCADE,
  eval_score    integer     NOT NULL,
  depth_reached integer     NOT NULL CHECK (depth_reached >= 1),
  nodes_visited integer     NOT NULL CHECK (nodes_visited >= 0),
  elapsed_ms    integer     NOT NULL CHECK (elapsed_ms >= 0)
);

CREATE TABLE opening_tags (
  id       integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  eco_code text    NOT NULL UNIQUE CHECK (eco_code ~ '^[A-E][0-9]{2}$'),
  name     text    NOT NULL UNIQUE CHECK (char_length(trim(name)) BETWEEN 1 AND 120),
  category text    NOT NULL CHECK (char_length(trim(category)) BETWEEN 1 AND 60)
);

CREATE TABLE game_opening_tags (
  game_id        integer     NOT NULL REFERENCES games(id) ON DELETE CASCADE,
  opening_tag_id integer     NOT NULL REFERENCES opening_tags(id) ON DELETE CASCADE,
  assigned_at    timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (game_id, opening_tag_id)
);