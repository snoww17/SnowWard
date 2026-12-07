CREATE TABLE `inquiries` (
  `id` text PRIMARY KEY NOT NULL,
  `email` text NOT NULL,
  `message` text NOT NULL,
  `created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
