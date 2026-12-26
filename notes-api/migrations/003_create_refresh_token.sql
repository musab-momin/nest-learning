CREATE TABLE refresh_tokens(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    family_id TEXT NOT NULL,
    user_id UUID NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    expires_at TIMESTAMPTZ,
    used_at TIMESTAMPTZ DEFAULT NULL,
    family_expires_at TIMESTAMPTZ,
    revoked BOOLEAN DEFAULT FALSE,
    claims JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE INDEX refresh_tokens_family_id_idx
ON refresh_tokens (family_id);

CREATE INDEX refresh_tokens_user_id_idx
ON refresh_tokens (user_id);

CREATE INDEX refresh_tokens_family_expires_at_idx
ON refresh_tokens (family_expires_at);