-- Run this in Supabase SQL Editor if you already have clients/artwork_jobs tables.
-- Adds avatar_path and job_number; makes clients use phone only (drops whatsapp_number).

-- Clients: add avatar_path, remove duplicate whatsapp (use phone for WhatsApp), add surname
ALTER TABLE clients ADD COLUMN IF NOT EXISTS avatar_path TEXT;
ALTER TABLE clients ADD COLUMN IF NOT EXISTS surname VARCHAR(150);
ALTER TABLE clients DROP COLUMN IF EXISTS whatsapp_number;

-- Artwork jobs: add unique job number (ddmmyy-N)
ALTER TABLE artwork_jobs ADD COLUMN IF NOT EXISTS job_number VARCHAR(20);
CREATE UNIQUE INDEX IF NOT EXISTS idx_artwork_jobs_job_number ON artwork_jobs(job_number) WHERE job_number IS NOT NULL;

-- Artwork jobs: add new studio status flow values
-- IMPORTANT: Run this file in 2 passes.
-- Pass 1: run through the ALTER TYPE statements (lines below), then commit/finish.
-- Pass 2: run the UPDATE block at the bottom in a NEW query execution.
-- Postgres does not allow using a new enum value in the same transaction where it was added.
ALTER TYPE item_status ADD VALUE IF NOT EXISTS 'received';
ALTER TYPE item_status ADD VALUE IF NOT EXISTS 'ready';
ALTER TYPE item_status ADD VALUE IF NOT EXISTS 'firing_1';
ALTER TYPE item_status ADD VALUE IF NOT EXISTS 'dipped_and_drying';
ALTER TYPE item_status ADD VALUE IF NOT EXISTS 'firing_2';
ALTER TYPE item_status ADD VALUE IF NOT EXISTS 'qc';
ALTER TYPE item_status ADD VALUE IF NOT EXISTS 'success';
ALTER TYPE item_status ADD VALUE IF NOT EXISTS 'failure';
ALTER TYPE item_status ADD VALUE IF NOT EXISTS 'ready_for_collection';
ALTER TYPE item_status ADD VALUE IF NOT EXISTS 'collected';

-- ---------------------------------------------------------------------------
-- PASS 2 ONLY (run in a new execution after PASS 1 is committed)
-- Map legacy values to new flow
-- ---------------------------------------------------------------------------
UPDATE artwork_jobs SET status = 'received' WHERE status = 'painted';
UPDATE artwork_jobs SET status = 'ready' WHERE status = 'prepping_for_finish';
UPDATE artwork_jobs SET status = 'firing_1' WHERE status = 'first_bake';
UPDATE artwork_jobs SET status = 'dipped_and_drying' WHERE status = 'on_way_to_oven';
UPDATE artwork_jobs SET status = 'firing_2' WHERE status = 'second_bake';
UPDATE artwork_jobs SET status = 'ready_for_collection' WHERE status = 'finished';
UPDATE artwork_jobs SET status = 'collected' WHERE collection_date IS NOT NULL AND status <> 'collected';
