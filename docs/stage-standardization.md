# STAGE-STD — Chuẩn hóa cách gọi: Stage + dạng bài cho Intro/Review từ vựng

**Trạng thái: CONFIRMED** (chủ dự án duyệt 2026-12-12). Đã fold vào `docs/PROJECT_SPEC.md` §21 + `docs/learning-rules-v12.md`. Plan code *behavior-preserving* cho phần đổi nhãn làm ở bước sau.

Lấy ý tưởng từ ladder stage của vocab-app (`js/logic.js`). **Chỉ chuẩn hóa cách gọi — bài tập, nội dung, điểm, FSRS, Review card giữ y chang.** Không đổi hành vi học.

## 1. Vấn đề

Cùng một vòng đời mục đang được mô tả bằng hai bộ từ vựng tách rời:

| | Intro | Review |
|---|---|---|
| Nơi định nghĩa | `STAGE_TYPES[area][1..3]` ([lib/v12/card-types.ts](../lib/v12/card-types.ts)) | `REVIEW_CARDS` (cùng file) |
| Gọi là | "Intro 1 / 2 / 3", `CardType` theo `Stage = 1|2|3` | "Card", gồm `parts`, chạy FSRS |
| Quan hệ | — | nằm ngoài trục Stage |

→ Khó nói chuyện thống nhất: "Intro 3" và "Review card" là hai khái niệm khác nhau dù cùng là "dạng bài của một mục".

## 2. Bộ từ vựng chuẩn hóa — ladder 1–5

Một trục Stage duy nhất cho mọi khu (kana / radical / kanji / word_kanji). Mỗi Stage chứa các **dạng bài** (thuật ngữ gộp cho `CardType` của Intro và Review card).

| Stage | Tên chuẩn | Là cái gì hiện nay | Trả lời | Ghi điểm / lịch |
|---|---|---|---|---|
| 1 | Giới thiệu / Nhận ra | "Intro 1" | choice | điểm theo loại thẻ (V12 §3.1) |
| 2 | Nhớ lại | "Intro 2" | choice | nt |
| 3 | Tự viết | "Intro 3" | typing / assembly | nt |
| 4 | **Review** | `REVIEW_CARDS` + FSRS — **giữ y nguyên** | theo `parts` của Card | FSRS (V12 §3.3) |
| 5 | **Đã thuộc (`learned`)** | cờ đánh dấu, **không bài tập, không logic thêm** | — | — |

Quy ước: "dạng bài" = một `CardType` (Stage 1–3) hoặc một Review card và các `parts` của nó (Stage 4). Stage 5 không có dạng bài.

## 3. Bảng dạng bài theo Stage, theo khu (nội dung y chang hiện tại)

Cột Stage 1–3 lấy nguyên từ `STAGE_TYPES`; Stage 4 lấy nguyên từ `REVIEW_CARDS`.

### 3.1 Kana (khu Từ vựng Kana)
| Stage | Dạng bài (identifier y chang) | Mô tả |
|---|---|---|
| 1 | `kana_meaning` | Kana → nghĩa |
| 2 | `meaning_kana`, `listen_kana` | nghĩa → Kana; nghe → Kana |
| 3 | `meaning_type_kana` | nghĩa → gõ Kana |
| 4 | Card `kana_type` = parts `[type_kana]` | Review FSRS, y nguyên |
| 5 | — | `learned` |

### 3.2 Bộ thủ (radical)
| Stage | Dạng bài | Mô tả |
|---|---|---|
| 1 | `radical_hanviet`, `radical_meaning` | bộ → Hán Việt/tên; bộ → nghĩa |
| 2 | `hanviet_radical`, `meaning_radical` | tên → bộ; nghĩa → bộ |
| 3 | — (không có) | |
| 4 | — (bộ thủ không có Card ôn, chốt 2026-11-22) | |
| 5 | — | `learned` sau khi xong Stage 2 |

→ Bộ thủ đi đường **1 → 2 → 5**, bỏ qua 3 và 4 (đúng hiện trạng). `lastStage(radical) = 2` giữ nguyên.

### 3.3 Chữ Kanji
| Stage | Dạng bài | Mô tả |
|---|---|---|
| 1 | `kanji_hanviet`, `kanji_meaning` | Kanji → Hán Việt; Kanji → nghĩa |
| 2 | `hanviet_kanji`, `kanji_similar`¹ | Hán Việt → Kanji; phân biệt chữ gần giống |
| 3 | `kanji_type_hanviet` | Kanji → gõ Hán Việt |
| 4 | Card `kanji` = parts `[type_hanviet, choose_meaning]` | Review FSRS, **giữ cả phần chọn nghĩa** |
| 5 | — | `learned` |

¹ `kanji_similar` chỉ có khi chữ có cặp gần giống đã duyệt (`hasSimilar`).

### 3.4 Từ vựng Kanji (word_kanji)
| Stage | Dạng bài | Mô tả |
|---|---|---|
| 1 | `word_hanviet`, `word_meaning` | từ → Hán Việt; từ → nghĩa |
| 2 | `meaning_hanviet`, `hanviet_word` | nghĩa → Hán Việt; Hán Việt → từ |
| 3 | `meaning_type_hanviet` | nghĩa → gõ Hán Việt |
| 4 | Card `word_kanji` = parts `[type_hanviet, choose_meaning]` | Review FSRS, y nguyên |
| 5 | — | `learned` |

## 4. Những gì KHÔNG đổi

- Danh sách dạng bài, chiều hỏi, số điểm mỗi loại (`passFor`), số lần/ngày, nhịp chuyển Stage 1→2→3.
- `REVIEW_CARDS` và toàn bộ FSRS (độ bền, due, lapses, archive thủ công).
- Dữ liệu người học: `item_cards`, `review_cards`, tiến độ — không cần migration về nội dung.

## 5. Chỗ "cách gọi" sẽ đổi (chi tiết để fold vào SSOT)

Chỉ là thuật ngữ/label/type, không đổi hành vi:

1. **Thuật ngữ:** "Intro 1/2/3" → "Stage 1/2/3"; "Review"/"Card" → "Stage 4 (Review)"; thêm "Stage 5 (Đã thuộc / `learned`)". "CardType" và "Review card" gọi chung là **dạng bài** của một Stage.
2. **`PROJECT_SPEC.md`:** thêm một mục định nghĩa ladder 1–5 làm chuẩn, trỏ các mục Intro/Review hiện có về trục này.
3. **`learning-rules-v12.md`:** §2–6 đổi nhãn "Intro n" → "Stage n"; §3.3 "Review" ghi rõ "= Stage 4"; thêm dòng "Stage 5 = `learned`".
4. **Code (plan riêng sau khi duyệt, behavior-preserving):** mở rộng kiểu `Stage` khái niệm 1–5 ở tầng nhãn/hiển thị, hoặc thêm một lớp map tên — **không** đổi `STAGE_TYPES`, `REVIEW_CARDS`, `passFor`, `applyAnswer`. Phạm vi code sẽ chốt ở plan kế tiếp, không nằm trong bản spec này.

## 6. Stage 5 = `learned` (chốt 2026-12-12)

- **D-STD-1 — CHỐT:** Stage 5 (`learned`) **dùng luôn kho *archive* thủ công hiện có** ([lib/review/archive.ts](../lib/review/archive.ts), nút "I've learned this card" trong lúc ôn). Không thêm cờ mới, không logic mới: một mục ở Stage 5 = một Card đã được đưa vào archive. Rời khỏi archive (hoàn tác) = quay lại Stage 4.
- Stage 5 không có bài tập, không lịch FSRS đang chạy (Card giữ lịch tại thời điểm lưu trữ, như `ArchivedCard` hiện nay).
