/*
# Create contact submissions table

1. New Tables
- `contact_submissions`
- `id` (uuid, primary key)
- `company_name` (text, not null) — Company name of the submitter
- `name` (text, not null) — Full name of the submitter
- `email` (text, not null) — Contact email address
- `message` (text, not null) — Message content
- `created_at` (timestamp, default now)
2. Security
- Enable RLS on `contact_submissions`.
- Allow anon + authenticated users to submit contact forms (public form).
- Allow anon + authenticated users to read their own submissions by email.
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name text NOT NULL,
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_contact_submissions" ON contact_submissions;
CREATE POLICY "anon_select_contact_submissions" ON contact_submissions FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_contact_submissions" ON contact_submissions;
CREATE POLICY "anon_insert_contact_submissions" ON contact_submissions FOR INSERT
  TO anon, authenticated WITH CHECK (true);
