ALTER TABLE notes
ADD COLUMN owner_id UUID REFERENCES users(id)
ON DELETE CASCADE;

CREATE INDEX notes_owner_id_created_at_idx
ON notes (owner_id, created_at);