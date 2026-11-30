-- =============================================================================
-- Từ vựng N3 (Soumatome bài 51–56, Mimikara bài 57–63, docs/vocab-n3-review.md): nới giới hạn cột lesson từ 50 lên 63.
-- Chạy lại nhiều lần vẫn an toàn.
-- =============================================================================
alter table public.vocabularies drop constraint if exists vocabularies_lesson_check;
alter table public.vocabularies add constraint vocabularies_lesson_check check (lesson between 1 and 63);
