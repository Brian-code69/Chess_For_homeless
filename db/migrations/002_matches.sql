CREATE TABLE matches (
  id           integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  white_player text        NOT NULL CHECK (char_length(white_player) BETWEEN 1 AND 80),
  black_player text        NOT NULL CHECK (char_length(black_player) BETWEEN 1 AND 80),
  mode         text        NOT NULL CHECK (mode IN ('blitz', 'rapid', 'classical')),
  status       text        NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'finished')),
  result       text        CHECK (result IS NULL OR result IN ('1-0', '0-1', '1/2-1/2')),
  created_at   timestamptz NOT NULL DEFAULT now()
);