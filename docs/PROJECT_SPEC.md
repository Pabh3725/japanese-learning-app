# PROJECT_SPEC — Projap (Japanese Learning App)

> **Vai trò:** Single Source of Truth cho sản phẩm, learning system, kiến trúc và trạng thái dự án.
>
> **Phiên bản:** 5.0 — Learning System Design V12 (IMPLEMENTED, trên prod từ 2026-11-19)
>
> **Ngày:** 2026-11-19 (V9: 2026-11-10; V8: 2026-11-05; V7: 2026-10-31; V6: 2026-10-16)
>
> **Đọc §21 trước** (Design V12, luật đầy đủ ở `docs/learning-rules-v12.md` `RULES_V12`). Với Từ vựng, Kanji và Review, §21 thay cho §5–§7, §18 và các mục Stage / AIS / Kanji của §19; các mục đó chỉ còn để truy vết quyết định. Grammar (§20), JLPT, Luyện nghe, Practice, Library giữ như cũ.
>
> **§18:** §18 là bản mô tả đầy đủ của Design V8. Mọi chỗ khác trong tài liệu mâu thuẫn với §18 thì §18 được ưu tiên. Các bảng lịch sử V7 được giữ để truy vết quyết định.
>
> **Source đã kiểm tra:** repository `nihongo-app-design`, commit `afbd50d` (`chore: import original v0 UI`), branch hiện tại `docs/mvp-scope`.
>
> **Tài liệu liên quan:** `docs/ui-audit.md` (ARCH-02), `docs/mvp-scope.md` (PLAN-01), `docs/architecture.md` (ARCH-03), `docs/ux-flow-audit.md` (UX-01). Khi các tài liệu này mâu thuẫn với PROJECT_SPEC, **PROJECT_SPEC (Design V6) được ưu tiên** (xem §12.6).
>
> **Quan hệ tài liệu:** PROJECT_SPEC là bản tổng hợp cấp cao. Chi tiết kiến trúc (Auth/session, DAL, sequence diagram, ADR) nằm ở ARCH-03; chi tiết UX gap (`UXI-xx`, `FG-xx`) nằm ở UX-01. PROJECT_SPEC tham chiếu các mã này thay vì chép lại.
>
> **Ghi chú phiên bản learning flow:** ARCH-03 và UX-01 viết theo "Learning Flow V5". Tài liệu này dùng **Design V7** — chủ dự án chốt ngày 2026-10-31 (PLAN-02), thay cho các phần tương ứng của Design V6 (2026-10-16). Khác biệt V5→V6 ở §12.6; khác biệt **V6→V7 ở §17**. Nhãn **CONFIRMED (V7)** đánh dấu quyết định mới ngày 2026-10-31.
>
> **Tóm tắt V7:** nhiều người học (đăng nhập username + mật khẩu); nội dung cố định do server seed; lộ trình từ mới cố định; "Bài học hôm nay" gộp review FSRS bắt buộc + học stage, chia thành các phiên ~5 phút; card FSRS tạo theo từng stage; qua stage bằng điểm; Practice không đổi lịch FSRS nhưng cộng điểm card. Kế hoạch task hiện hành: tab "Tasks v2" của Google Sheet kế hoạch dự án.
>
> **Tóm tắt V8 (2026-11-05):** web có ba khu riêng. **Learn** là phần học chính theo Stage, có lịch FSRS riêng; **Review** là phần ôn Card dài hạn, có lịch riêng; **Kanji** dạy từng chữ, gộp học và ôn vào một luồng, và nằm trong MVP. Không còn luồng gộp "Bài học hôm nay". Chi tiết: §18.

## Cách đọc tài liệu

Mọi yêu cầu, thiết kế và trạng thái trong tài liệu được gắn một nhãn:

| Nhãn | Ý nghĩa | Được phép làm gì |
| --- | --- | --- |
| **CONFIRMED** | Chủ dự án đã chốt. | Dùng làm yêu cầu khi thiết kế/triển khai. Muốn đổi phải hỏi chủ dự án. |
| **PROPOSED** | Thiết kế đề xuất, hợp lý với các quyết định đã chốt nhưng chưa được duyệt. | Dùng làm điểm xuất phát cho thảo luận/ADR. **Không** triển khai như quyết định cuối khi chưa được duyệt. |
| **PENDING** | Chưa có quyết định; có thể có nhiều phương án. | Không tự chọn ngầm. Liệt kê trong §14 Open Decisions. |
| **IMPLEMENTED** | Đã xác minh trực tiếp trong source. | Mô tả đúng những gì code đang làm — kể cả khi chỉ là demo/mock. |

Bổ sung cho IMPLEMENTED:

- **IMPLEMENTED (UI demo)** — tương tác hoạt động trong browser nhưng dùng mock data hoặc React state; mất khi refresh.
- **IMPLEMENTED (placeholder)** — chỉ có card/route minh họa, chưa có chức năng.

---

## 1. Project Overview

### 1.1 Giới thiệu

Projap là web app học tiếng Nhật cá nhân, tập trung vào **Vocabulary** và **Kanji** trình độ JLPT. Ứng dụng kết hợp ba cách học độc lập: bài học ngắn hằng ngày (cảm hứng Duolingo), ôn tập theo lịch FSRS (cảm hứng Anki), và luyện tập tự do bằng mini-game.

Frontend hiện tại được tạo bằng v0 và là nền tảng UI sẽ được tái sử dụng. Repository nằm tại thư mục `nihongo-app-design`.

### 1.2 Mục tiêu — CONFIRMED

| # | Mục tiêu |
| --- | --- |
| G1 | Học Vocabulary và Kanji JLPT N5 trước, N4 sau. |
| G2 | Ghi nhớ dài hạn nhờ Active Recall và FSRS, không chỉ "xem qua". |
| G3 | Phiên học ngắn (~5 phút), nghỉ giữa các phiên được, tiến độ được giữ. Mỗi người tự chỉnh khối lượng trong Settings; câu chưa làm chuyển sang hôm sau, không phạt. *(V8)* |
| G4 | Tiến độ được lưu bền vững và đồng bộ giữa desktop và mobile. |
| G5 | ~~Import CSV/JSON; backup/restore~~ → **V7:** nội dung học cố định, chỉ server seed; người học không import. Backup/restore hoãn sau MVP. |
| G6 | UI Dark Modern, Minimalist, Gamified; tái sử dụng frontend v0. |
| G7 | Nhiều người học dùng chung ứng dụng, mỗi người có tiến độ, lịch ôn và settings riêng. *(V7)* |

### 1.3 Người dùng — CONFIRMED (V7)

- **Nhiều người học** (V7, thay "một người học duy nhất" của V6), người Việt, học qua tiếng Việt.
- Tự đăng ký / đăng nhập bằng **username + mật khẩu** (không cần email); mỗi tài khoản có dữ liệu học riêng, cách ly bằng RLS. *(AUTH-01, 2026-11-04: thay cho Google)*
- Dùng trên PC và điện thoại, cần cùng một tiến độ.
- Có lợi thế Hán Việt: âm Hán Việt là một kênh ghi nhớ quan trọng cho từ chứa Kanji.

Không có teacher/student hay admin portal trong MVP. Nội dung do developer quản lý qua seed (§3.9).

### 1.4 Phạm vi N5 MVP — tóm tắt

- Nội dung: Vocabulary N5 (dataset hoàn chỉnh đã có, kèm Hán Việt toàn từ và liên kết Kanji) — CONFIRMED (V7).
- MVP có bốn khu: **Learn**, **Review**, **Kanji** và **Practice** (V8, §18).
- Persistence + Auth (username + mật khẩu) + sync qua Supabase; nhiều người học.
- Không import/backup trong MVP.
- Chi tiết P0/P1/Out of Scope: §13.

---

## 2. Product Vision & Learning Philosophy

### 2.1 Triết lý học

> Học ít mỗi lần, nhớ chủ động, tăng độ khó dần, trộn lẫn nội dung và để thuật toán quyết định thời điểm ôn.

Các nguyên tắc dưới đây đều **CONFIRMED** về định hướng; con số cụ thể (thời lượng, threshold) là cấu hình khởi đầu.

| Nguyên tắc | Ý nghĩa trong Projap |
| --- | --- |
| **Micro-learning** | Một Daily Lesson ~5 phút với mục tiêu rõ. Người học có thể học thêm phiên khác hoặc nghỉ; không có "phạt" khi dừng. |
| **Active Recall** | Bằng chứng ghi nhớ đến từ việc tự nhớ lại (chọn, ghép, gõ) chứ không phải đọc lại. Câu đúng nhờ hint hoặc sau khi xem đáp án **không** tính vào checkpoint. |
| **Progressive Learning** | Mỗi từ đi qua 5 Stage: giới thiệu → nhận diện → ghép → nhớ tự do. Kana/Meaning trước, Kanji/Hán Việt sau. Thứ tự **từ mới** theo một lộ trình cố định (V7). |
| **Interleaving** | Learning Queue trộn nhiều từ, nhiều Skill, nhiều Exercise Type. Lượt đúng phải được xen kẽ, không lặp lại liên tiếp cùng một câu. |
| **FSRS** | Ôn tập dài hạn dùng thuật toán FSRS với 4 mức Again/Hard/Good/Easy. Chỉ Official Review mới thay đổi lịch FSRS. |
| **Không reset khi sai** | Sai một câu chỉ ảnh hưởng skill liên quan, không xóa tiến độ đã đạt. |
| **Checkpoint ≠ Mastery** | Đạt checkpoint nghĩa là đã có bằng chứng học ban đầu; trí nhớ dài hạn do FSRS theo dõi. Hoàn thành Stage 5 không đồng nghĩa với thành thạo. |

### 2.2 Module — CONFIRMED (V7)

> **V8 thay mục này:** Learn và Review tách riêng, có thêm khu Kanji (§18). Bảng dưới là thiết kế V7, giữ để truy vết.

V7 thay "ba module độc lập" của V6: Daily Lessons và FSRS Review được **gộp vào một luồng hằng ngày** là "Bài học hôm nay". Các loại event vẫn tách riêng (§4.1).

| Module | Cảm hứng | Vai trò | Ảnh hưởng FSRS |
| --- | --- | --- | --- |
| **Bài học hôm nay** — phần Review | Anki | Ôn card FSRS đến hạn; bài tập do máy chấm, kết quả quy ra Again/Hard/Good/Easy | **Có** — nguồn duy nhất cập nhật FSRS |
| **Bài học hôm nay** — phần học (Daily Lessons) | Duolingo | Tiếp tục từ đang học dở + học từ mới, đưa từ qua 5 Stage | Không đổi lịch; **tạo card** khi qua stage (§7.3) |
| Practice / Mini-games | Game luyện tập | Luyện tự do, vòng boss trong bài học | Không đổi lịch; cộng điểm card (§7.6) |

- **Review là bắt buộc** (V7, thay V6 "không bắt buộc ôn trước khi học mới"). Từ mới chỉ mở khi số card due còn dưới ngưỡng (§6.1).
- Bài học hôm nay chia thành các phiên ~5 phút và phải hoàn thành trong ngày.
- Module Kanji độc lập: sau MVP (OD-27).

---

## 3. Functional Requirements

Ký hiệu cột "Hiện trạng" tham chiếu §12.

### 3.1 Dashboard

| ID | Yêu cầu | Nhãn | Hiện trạng |
| --- | --- | --- | --- |
| FR-DB-01 | Hiển thị số card FSRS đến hạn và lối vào Review. | CONFIRMED (module Review tồn tại) | UI demo, số mock |
| FR-DB-02 | Nút chính "Bắt đầu học hôm nay"; hiển thị due hôm nay, từ đang học dở, từ mới còn mở, tiến độ lộ trình (x/N từ). | CONFIRMED (V7) | UI demo |
| FR-DB-03 | Hiển thị tổng Vocabulary/Kanji đã học. | PROPOSED (PLAN-01) | UI demo, `strength` hard-code |
| FR-DB-04 | Lối vào Practice nhanh. | IMPLEMENTED (UI demo) | `quick-training.tsx` |
| FR-DB-05 | Streak. | Ngoài MVP (V7) | UI demo, số mock |
| FR-DB-06 | Người dùng mới (chưa có dữ liệu) thấy empty state, không thấy số mock. | PROPOSED | Chưa có |

### 3.2 Daily Lessons

| ID | Yêu cầu | Nhãn |
| --- | --- | --- |
| FR-DL-01 | Phiên học ~5 phút, nhiều dạng bài tập; "Bài học hôm nay" gồm một hoặc nhiều phiên. | CONFIRMED (V7) |
| FR-DL-02 | Sau mỗi phiên có thể nghỉ hoặc học phiên tiếp; **phải hoàn thành hết các phiên trong ngày**. | CONFIRMED (V7) |
| FR-DL-03 | Mỗi Vocabulary có tiến độ Stage riêng; một bài không bắt buộc đưa từ qua đủ 5 Stage. | CONFIRMED |
| FR-DL-04 | Nội dung mỗi ngày tính động: card due + từ đang học dở + từ mới (§6.1). | CONFIRMED (V7) |
| FR-DL-05 | **Lộ trình từ mới cố định** theo thứ tự trong data (`sort_order`); không chia theo chủ đề. | CONFIRMED (V7) |
| FR-DL-06 | ~~Không bắt buộc ôn FSRS trước khi học mới~~ → **Review bắt buộc**; từ mới chỉ mở khi số due < ngưỡng. | CONFIRMED (V7) |
| FR-DL-07 | Tạm dừng và tiếp tục qua nhiều phiên mà không mất bằng chứng đã có. | CONFIRMED |
| FR-DL-08 | Học Kanji độc lập (module Kanji). | Sau MVP (V7, OD-27) |
| FR-DL-09 | "Học thêm" sau khi hết quota: lấy từ tiếp theo trong lộ trình, **mượn quota ngày mai** (tối đa 1 ngày), vẫn bị ngưỡng due chặn. Không kéo review của ngày sau lên sớm. | CONFIRMED (V7) |

Chi tiết: §5, §6.

### 3.3 Vocabulary

| ID | Yêu cầu | Nhãn |
| --- | --- | --- |
| FR-VO-01 | Mỗi từ có: cách viết (Kanji nếu có), Hiragana/Kana, Romaji, nghĩa tiếng Việt, Hán Việt toàn từ (nếu có Kanji), JLPT level. | CONFIRMED |
| FR-VO-02 | Bốn Skill S1 Meaning, S2 Kana, S3 Kanji, S4 Hán Việt. Romaji chỉ hỗ trợ phát âm. | CONFIRMED |
| FR-VO-03 | Từ chỉ có Kana không yêu cầu S3/S4 và bỏ qua Stage 3–4. | CONFIRMED |
| FR-VO-04 | Không bắt buộc học từng Kanji độc lập trước khi học từ chứa nó. | CONFIRMED |
| FR-VO-05 | Liên kết Vocabulary ↔ Kanji thành phần. | CONFIRMED (Kanji thuộc nhiều Vocabulary) |
| FR-VO-06 | Người học **loại từ khỏi lộ trình** của mình: từ chưa học thì bỏ qua; từ đã học thì card bị tạm ngưng. Khôi phục được từ Library. | CONFIRMED (V7) |
| FR-VO-07 | Mỗi từ có thể có `emoji` minh họa (tuỳ chọn). | CONFIRMED (V7) |

### 3.4 Kanji

| ID | Yêu cầu | Nhãn |
| --- | --- | --- |
| FR-KJ-01 | Mỗi Kanji có character, meanings, Hán Việt, readings. | CONFIRMED |
| FR-KJ-02 | Một Kanji có thể thuộc nhiều Vocabulary. | CONFIRMED |
| FR-KJ-03 | Khu Kanji độc lập bên cạnh Vocabulary, dạy từng chữ. | CONFIRMED — **trong MVP** (V8, §18.6) |
| FR-KJ-04 | Mỗi chữ có một lịch học ngắn hạn, rồi một lịch FSRS dài hạn. | CONFIRMED (2026-11-07) |
| FR-KJ-05 | Khu Kanji có giai đoạn Học tính điểm riêng, không dùng Stage của từ; dạng bài theo §18.6. | CONFIRMED (2026-11-07) |
| FR-KJ-06 | Lưu và kiểm tra toàn bộ On/Kun trong file data; chữ không có Kun thì không hỏi Kun. | CONFIRMED (V8) |
| FR-KJ-07 | Stroke count, components. | PROPOSED (source v0 đã có trường này trong mock) |

### 3.5 FSRS Review

| ID | Yêu cầu | Nhãn |
| --- | --- | --- |
| FR-RV-01 | Ôn theo lịch FSRS bằng **bài tập do máy chấm** (chọn, ghép, gõ, nghe); kết quả quy ra rating (§7.5). | CONFIRMED (V7) |
| FR-RV-02 | Bốn rating Again / Hard / Good / Easy. | CONFIRMED |
| FR-RV-03 | Chỉ Official Review cập nhật trạng thái FSRS. | CONFIRMED |
| FR-RV-04 | ~~Ôn độc lập~~ → Review nằm trong "Bài học hôm nay" và là phần bắt buộc. | CONFIRMED (V7) |
| FR-RV-05 | Vocabulary có nhiều card theo nhiều mục tiêu ghi nhớ. | CONFIRMED |
| FR-RV-06 | 5 loại card, tạo theo stage; card giàn giáo bỏ khi đủ điểm (§7.3–7.4). | CONFIRMED (V7) |
| FR-RV-07 | Lưu card state, due và review log append-only; chống submit trùng; server quyết định lịch. | CONFIRMED (V7) |
| FR-RV-08 | Tối đa **120** review/ngày (mặc định, chỉnh trong Settings); card cùng một từ đến hạn cùng ngày đều được hiện. | CONFIRMED (V7) |

Chi tiết: §7.

### 3.6 Practice / Mini-games

| ID | Yêu cầu | Nhãn |
| --- | --- | --- |
| FR-PR-01 | Luyện tập tự do theo kỹ năng. | CONFIRMED |
| FR-PR-02 | Mini-games: Vocabulary Matching, Kana Assembly, Kanji Assembly, Hán Việt Assembly, Speed Matching, Recall Challenge. MVP chỉ có **Speed Matching** (cả chế độ Luyện tập và vòng boss trong bài học); còn lại sau MVP. | CONFIRMED (V7 về phạm vi MVP) |
| FR-PR-03 | Lưu kết quả luyện tập. | CONFIRMED |
| FR-PR-04 | Không trực tiếp thay đổi lịch FSRS. | CONFIRMED |
| FR-PR-05 | Chỉ luyện từ đã học/đã unlock; ưu tiên Card lâu chưa ôn. | CONFIRMED (V7) |
| FR-PR-06 | Practice **cộng điểm card** (Again −1, Hard 0, Good +1) để bỏ card giàn giáo; không đổi `due`. | CONFIRMED (V7) phần điểm |

Chi tiết: §8.

### 3.7 Library

| ID | Yêu cầu | Nhãn |
| --- | --- | --- |
| FR-LB-01 | Duyệt Vocabulary và Kanji theo tab. | IMPLEMENTED (UI demo) |
| FR-LB-02 | Tìm Vocabulary theo cách viết, kana, romaji, nghĩa. | CONFIRMED (V7) |
| FR-LB-03 | Xem chi tiết từ và tiến độ học: Kanji thành phần, Hán Việt, Stage, card, điểm. | CONFIRMED (V7) |
| FR-LB-04 | Đọc dữ liệu thật từ database. | CONFIRMED (V7, P0) |
| FR-LB-05 | Loại từ khỏi lộ trình / khôi phục (FR-VO-06). | CONFIRMED (V7) |
| FR-LB-06 | Không có lối "Học từ này" ngoài lộ trình trong MVP. | CONFIRMED (V7) |

### 3.8 Progress

| ID | Yêu cầu | Nhãn |
| --- | --- | --- |
| FR-PG-01 | Thống kê đã học, retention, hoạt động theo tuần. | IMPLEMENTED (UI demo, mock) |
| FR-PG-02 | Mọi số liệu tổng hợp truy vết được về attempts/reviews. | PROPOSED |
| FR-PG-03 | Hiển thị Stage của từng từ và trạng thái checkpoint từng Skill. | PROPOSED |
| FR-PG-04 | Achievements, chart nâng cao. | PROPOSED (P1) |

### 3.9 Import/Export

| ID | Yêu cầu | Nhãn |
| --- | --- | --- |
| FR-IE-01 | ~~Import Vocabulary bằng CSV/JSON~~ → Người học **không** import. Nội dung (Vocabulary, Kanji, liên kết) do server seed bằng lệnh `pnpm seed` (service role key, chỉ chạy trên máy dev/CI). | CONFIRMED (V7) |
| FR-IE-02 | Backup/restore dữ liệu người học. | Sau MVP (V7) |
| FR-IE-03 | Seed: validate toàn bộ file → dry-run báo cáo → upsert; báo lỗi theo dòng. | CONFIRMED (V7) |
| FR-IE-04 | Seed **idempotent**, upsert theo **ID ổn định** của từng item; chạy lại không nhân đôi, không làm mất tiến độ người học. Sửa nội dung = sửa file seed rồi chạy lại. | CONFIRMED (V7) |
| FR-IE-05 | Seed cả Kanji và quan hệ Vocabulary–Kanji. | CONFIRMED (V7) |
| FR-IE-06 | Restore semantics. | Sau MVP (V7) |

### 3.10 Settings

| ID | Yêu cầu | Nhãn |
| --- | --- | --- |
| FR-ST-01 | Daily goal và các switch. | IMPLEMENTED (UI demo, chỉ React state) |
| FR-ST-02 | Settings lưu theo từng người học và đồng bộ giữa thiết bị. | CONFIRMED (V7) |
| FR-ST-03 | Tham số học do người học tự chỉnh, mặc định và giới hạn theo §18.5. Bỏ chế độ xen kẽ/review trước. | CONFIRMED (V8) |
| FR-ST-04 | Romaji chỉ hiện ở Stage 1–2 (kiểu `gakkou`), ẩn từ Stage 3; riêng thẻ trả lời sai vẫn hiện (§18.3b). Furigana: PENDING. | CONFIRMED (V7) phần Romaji |

---

## 4. Complete Learning Architecture

### 4.1 Quan hệ giữa Daily Lessons, Review và Practice

```mermaid
flowchart LR
    subgraph Content["Content (master data)"]
        V[Vocabulary]
        K[Kanji]
        V <-- "vocabulary_kanji (N–N)" --> K
    end

    subgraph DL["A. Daily Lessons"]
        LQ[Learning Queue]
        ST[Stage 1–5 per Vocabulary]
        CP[Skill Checkpoints]
        LQ --> ST --> CP
    end

    subgraph RV["B. FSRS Review"]
        RC[Review Cards]
        FS[FSRS Scheduler]
        RL[Review Logs]
        RC --> FS --> RL
    end

    subgraph PR["C. Practice / Mini-games"]
        G[Games]
        PL[Practice Logs]
        G --> PL
    end

    Content --> LQ
    CP -- "qua stage → tạo card (V7)" --> RC
    Content --> G
    CP -. "chọn từ đã học (PROPOSED)" .-> G
    PL -. "cộng điểm card (V7)" .-> RC
    PL -- "KHÔNG cập nhật FSRS" --x FS
```

- Ba module dùng chung content và identity người học, nhưng **mỗi module có loại event riêng**: `learning attempt`, `review log`, `practice log`. Không được gộp các event này làm một.
- Đường nối Daily Lessons → Review: **mỗi stage xong tạo card của stage đó** — CONFIRMED (V7, §7.3).
- V7: phần A (học) và phần B (review) được phục vụ trong cùng một luồng "Bài học hôm nay" (§6), nhưng event vẫn tách: `learning attempt` cho phần học, `review log` cho phần review.

### 4.2 Phân biệt các khái niệm cốt lõi

| Khái niệm | Thuộc module | Định nghĩa | Phạm vi | Lưu bền vững? |
| --- | --- | --- | --- | --- |
| **Bài học hôm nay** *(V7)* | Daily Lessons + Review | Toàn bộ việc học của một ngày: review đến hạn + từ đang dở + từ mới; gồm một hoặc nhiều Lesson. | Một người học × một ngày | Suy ra từ dữ liệu, không cần bảng riêng |
| **Lesson** (phiên) | Daily Lessons + Review | Một phiên ~5 phút trong Bài học hôm nay, trộn câu review và câu học. | Nhiều từ, nhiều Stage | Có (PROPOSED: `learning_sessions`) |
| **Stage** | Daily Lessons | Bước tiến trình của **một từ** (1–5). | Một Vocabulary | Có |
| **Skill** | Daily Lessons, Practice, Review | Năng lực cần nhớ của một từ: S1 Meaning, S2 Kana, S3 Kanji, S4 Hán Việt. | Một Vocabulary × một Skill | Có |
| **Exercise Type** | Daily Lessons, Practice | Dạng câu hỏi: Recognition, Assembly, Flashcard Active Recall, Free Recall… | Một câu hỏi | Thuộc tính của Attempt |
| **Attempt** | Daily Lessons | Một lần trả lời một câu: đúng/sai, có hint không, có xem đáp án không. | Một câu | Có, append-only |
| **Checkpoint** | Daily Lessons | Điều kiện để hoàn thành một Stage. V7: đạt **điểm stage** theo §5.4. | Một Vocabulary × Stage | Có |
| **Điểm stage** *(V7)* | Daily Lessons | Điểm tích lũy trong Stage hiện tại của một từ: đúng +1, hint 0, sai −1. | Một Vocabulary × Stage | Có |
| **Điểm card** *(V7)* | Review, Practice | Điểm tích lũy của một card, dùng để bỏ card giàn giáo (§7.4). | Một Review Card | Có |
| **Review Card** | FSRS Review | Đơn vị FSRS lên lịch; mỗi card có state, due, stability, difficulty. | Một Vocabulary/Kanji × một mục tiêu ghi nhớ | Có |
| **Practice Log** | Practice | Kết quả một lượt chơi/câu trong mini-game. | Một game/câu | Có |

Quan hệ: một **Lesson** chứa nhiều **Attempt**; mỗi Attempt thuộc một Vocabulary, một **Skill**, một **Exercise Type**, ở một **Stage**; đủ điểm từ Attempt hợp lệ → đạt **Checkpoint** → Vocabulary lên **Stage** tiếp và sinh **Review Card** của Stage đó (V7).

### 4.3 Trạng thái tách biệt — CONFIRMED

| Trạng thái | Câu hỏi nó trả lời | Thay đổi khi |
| --- | --- | --- |
| Checkpoint đã đạt | "Từ này đã từng chứng minh skill X đủ để qua Stage chưa?" | Đạt điều kiện; **không bị mất khi sai sau đó** |
| Sức mạnh kỹ năng hiện tại (skill strength) | "Hiện tại skill X của từ này mạnh/yếu thế nào?" | Mỗi Attempt (và có thể Practice — PENDING) |
| FSRS card state | "Khi nào cần ôn card này?" | Chỉ Official Review |

---

## 5. Vocabulary Learning Flow

### 5.1 Bốn Skill — CONFIRMED

| Skill | Tên | Mục tiêu ghi nhớ | Áp dụng cho |
| --- | --- | --- | --- |
| **S1** | Meaning | Nhớ nghĩa tiếng Việt. | Mọi từ |
| **S2** | Kana | Nhận diện và nhớ cách đọc Hiragana. | Mọi từ |
| **S3** | Kanji | Nhận diện và ghép cách viết Kanji **của từ**. | Từ có Kanji |
| **S4** | Hán Việt | Nhớ âm Hán Việt của **toàn bộ từ** (vd. HỌC HIỆU, không chỉ HỌC). | Từ có Kanji |

- **Romaji** chỉ là hỗ trợ phát âm, không phải Skill, không có checkpoint riêng.
- Romaji kiểu **`gakkou`**, chỉ hiện ở Stage 1–2. Free Recall Kana: người học gõ Romaji, ô nhập tự đổi sang Kana bằng thư viện `wanakana`; đáp án so khớp bằng Kana — CONFIRMED (V7, OD-12).

### 5.2 Năm Stage — CONFIRMED

```mermaid
stateDiagram-v2
    [*] --> S1_Introduction
    S1_Introduction --> S2_KanaLearning: xem & xác nhận
    S2_KanaLearning --> S3_KanjiHVIntro: checkpoint S2 đạt\n(từ có Kanji)
    S2_KanaLearning --> S5_RetrievalCheck: checkpoint S2 đạt\n(từ chỉ có Kana)
    S3_KanjiHVIntro --> S4_MixedLearning: xem & xác nhận
    S4_MixedLearning --> S5_RetrievalCheck: checkpoint S4 đạt
    S5_RetrievalCheck --> InitialLearningComplete: checkpoint S5 đạt
    InitialLearningComplete --> [*]
```

| Stage | Tên | Nội dung | Skill được luyện |
| --- | --- | --- | --- |
| 1 | Introduction | Giới thiệu Hiragana, Romaji, Meaning. | (giới thiệu S1, S2) |
| 2 | Kana Learning | Kana → Meaning, Meaning → Kana, Hiragana Assembly, Flashcard Active Recall. | S1, S2 |
| 3 | Kanji & Hán Việt Introduction | Giới thiệu Kanji và Hán Việt toàn từ, liên kết với Kana/Meaning. | (giới thiệu S3, S4) |
| 4 | Mixed Learning | Kanji Recognition/Assembly, Hán Việt Recognition/Assembly, củng cố Meaning/Kana, Flashcard Active Recall. | S3, S4 (+ S1, S2) |
| 5 | Retrieval Check | Free Recall Meaning, Free Recall Kana, Free Recall Hán Việt (nếu áp dụng), Kanji Recall kết hợp bằng chứng Recognition/Assembly. | S1–S4 |

Hoàn thành Stage 5 = **hoàn thành vòng học ban đầu** (Initial Learning Complete), không phải Mastery.

### 5.3 Exercise Types

| Exercise Type | Mô tả | Skill | Stage | Component v0 có thể tái sử dụng |
| --- | --- | --- | --- | --- |
| Introduction Card | Xem thông tin, bấm tiếp tục. | — | 1, 3 | `flashcard-exercise.tsx`, `kanji-intro-exercise.tsx` |
| Kana → Meaning (Recognition) | Hiện Kana, chọn nghĩa. | S1 | 2, 4 | `choice-exercise.tsx` |
| Meaning → Kana (Recognition) | Hiện nghĩa, chọn Kana. | S2 | 2, 4 | `choice-exercise.tsx` |
| Hiragana Assembly | Ghép Kana từ mảnh. | S2 | 2, 4 | `assembly-exercise.tsx` (`pieceKind: 'kana'`) |
| Flashcard Active Recall | Tự nhớ rồi lật thẻ, tự đánh giá. **V7:** không tính điểm (mọi câu tính điểm đều do máy chấm). | — | (tuỳ chọn) | `japanese-flashcard.tsx` |
| Listening *(V7)* | Nghe phát âm (Web Speech API, đọc Kana) → chọn từ đúng. Thiết bị không có giọng `ja-JP` thì thay bằng dạng khác. | S1/S2 | 2, 4, Review | `choice-exercise.tsx` |
| Kanji Recognition | Hiện Kana/nghĩa, chọn cách viết Kanji đúng. | S3 | 4 | `choice-exercise.tsx` |
| Kanji Assembly | Ghép cách viết từ các chữ Kanji (có distractor). | S3 | 4, (5) | `assembly-exercise.tsx` (`pieceKind: 'kanji'`) |
| Hán Việt Recognition | Hiện từ, chọn Hán Việt toàn từ. | S4 | 4 | `choice-exercise.tsx` |
| Hán Việt Assembly | Ghép Hán Việt toàn từ từ các âm (vd. HỌC + HIỆU). | S4 | 4 | `assembly-exercise.tsx` (cần pieceKind mới — PROPOSED) |
| Free Recall | Gõ đáp án, không gợi ý. **V7:** chỉ cho Kana (gõ Romaji → Kana) và Hán Việt. **Không gõ nghĩa tiếng Việt.** | S2, S4 | 5, Review | `recall-exercise.tsx` |
| Meaning Assembly *(V7)* | Ghép nghĩa tiếng Việt từ các chữ cho sẵn (có distractor). | S1 | 5, Review | `assembly-exercise.tsx` |
| Meaning Recognition 6 *(V7)* | Chọn nghĩa đúng trong 6 đáp án (khó hơn bản 4 đáp án ở Stage 2). | S1 | 5, Review | `choice-exercise.tsx` |
| Kanji Recall (MVP) | **V7:** cả hai dạng — ghép Kanji **không gợi ý** với nhiều distractor hơn Stage 4, và chọn cách viết đúng trong 6 đáp án. | S3 | 5, Review | `assembly-exercise.tsx`, `choice-exercise.tsx` |

- Gõ Kanji bằng bàn phím Nhật **không bắt buộc** trong MVP — CONFIRMED.
- Hình thức "Hán Việt Assembly hoặc bài phù hợp thay thế" — CONFIRMED cho phép thay thế; dạng thay thế cụ thể PENDING.
- Mọi câu có đáp án là **nghĩa tiếng Việt** đều ở dạng chọn hoặc ghép, không gõ — CONFIRMED (V7, OD-14).
- Câu **Hán Việt ở Stage 5** có cả gõ (Free Recall) và chọn/ghép — CONFIRMED (V7).

### 5.4 Checkpoint từng Stage

#### Định nghĩa "lượt đúng độc lập" — CONFIRMED (định hướng)

Một Attempt chỉ được tính vào checkpoint khi **tất cả** điều kiện sau thỏa:

1. Trả lời đúng ngay lần trả lời đó.
2. Không dùng hint.
3. Không xem đáp án trước khi trả lời.
4. Được **xen kẽ** với câu khác (không phải lặp lại ngay sau một lượt của cùng từ/skill).

**Khoảng cách tối thiểu — CONFIRMED (V7, OD-04):** một câu của một từ chỉ được tính điểm (cộng **hoặc trừ**) khi có **ít nhất 4 câu khác** xen giữa nó và câu trước đó của cùng từ (câu review và câu học đều tính; câu vòng boss không tính). Mỗi Stage của một từ được cộng **tối đa +3 điểm mỗi ngày** (trần chỉ áp cho điểm cộng; ngày theo giờ Việt Nam). Vì vậy mỗi Stage tính điểm cần ít nhất 2 ngày. Chi tiết: `docs/learning-rules.md`.

> **V8:** mốc điểm chỉ mở stage sau; stage vẫn tiếp tục đến khi đạt mốc hoàn tất mới tạo card, và mỗi stage có mốc riêng (§18.3). Khi một câu đến hẹn là do lịch FSRS của Stage quyết định.

#### Checkpoint bằng điểm — CONFIRMED (V7), thay threshold đếm lượt của V6

Mỗi câu trong Stage được chấm điểm: **đúng +1**, **đúng nhờ hint 0**, **sai −1**; điểm stage **có thể âm**. Qua Stage khi **đạt 5 điểm** và mỗi yêu cầu bắt buộc dưới đây có ít nhất 1 điểm.

| Stage | Điều kiện qua | Yêu cầu bắt buộc (mỗi yêu cầu ≥ 1 điểm) |
| --- | --- | --- |
| 1 | Xem xong là qua (không tính điểm). | — |
| 2 | 5 điểm | Kana → Meaning; Meaning → Kana; Hiragana Assembly |
| 3 | Xem xong là qua (không tính điểm). | — |
| 4 | 5 điểm | Kanji Recognition; Kanji Assembly; Hán Việt Recognition; Hán Việt Assembly |
| 5 | 5 điểm | Mỗi **Skill** bắt buộc của từ: S1 (Meaning Assembly hoặc Meaning Recognition 6), S2 (Free Recall Kana), S3 (Kanji Recall ghép hoặc chọn 1/6), S4 (Hán Việt gõ hoặc chọn/ghép) |

- Stage 5 yêu cầu theo Skill (không theo từng dạng bài) để 5 điểm vẫn khả thi; các dạng bài vẫn được trộn đủ.
- Từ chỉ có Kana: Stage 5 chỉ yêu cầu S1 và S2.

Cấu hình nằm trong **một module có version**, không hard-code trong UI:

```ts
// PROPOSED — minh họa hình dạng cấu hình, không phải code đã tồn tại
export const VOCAB_STAGE_RULES_V2 = {
  version: 2,
  points: { correct: 1, hint: 0, wrong: -1, passAt: 5, maxPositivePerStagePerDay: 3, floor: null },
  spacing: { minOtherWordQuestions: 4 },
  stage2: { required: ['kana_to_meaning', 'meaning_to_kana', 'hiragana_assembly'] },
  stage4: { required: ['kanji_recognition', 'kanji_assembly', 'hanviet_recognition', 'hanviet_assembly'] },
  stage5: { requiredSkills: ['S1', 'S2', 'S3', 'S4'] }, // kana-only: ['S1', 'S2']
} as const
```

#### Sai thì sao — CONFIRMED

- Sai **không** reset toàn bộ tiến độ và **không** làm mất Stage đã qua; sai chỉ trừ điểm trong Stage hiện tại (V7).
- Skill sai được đưa lại vào Learning Queue sau khi xen kẽ câu khác.
- Sai có thể giảm skill strength (cách tính PENDING).

### 5.5 Ví dụ xuyên suốt: `学校`

```text
学校 — がっこう — gakkou — Trường học — HỌC HIỆU
Kanji thành phần: 学 (HỌC), 校 (HIỆU)
Skill bắt buộc: S1 Meaning, S2 Kana, S3 Kanji, S4 Hán Việt
```

| Stage | Ví dụ câu hỏi | Kết quả cần |
| --- | --- | --- |
| 1 | Thẻ: がっこう · gakkou · Trường học → "Tiếp tục" | Xác nhận đã xem |
| 2 | (a) がっこう → chọn nghĩa: *Trường học* / Học sinh / Đại học / Giáo viên<br>(b) *Trường học* → chọn Kana: がっこう / がくせい / だいがく / せんせい<br>(c) Ghép: [が][っ][こ][う] + distractor [く][せ]<br>(d) Flashcard: "Trường học" → tự nhớ → lật | 5 điểm, có điểm từ (a), (b) và (c); (d) không tính điểm (V7) |
| 3 | Thẻ: 学校 = 学 (HỌC) + 校 (HIỆU) → HỌC HIỆU, liên kết がっこう / Trường học | Xác nhận đã xem |
| 4 | (a) がっこう → chọn cách viết: 学校 / 学生 / 大学 / 先生<br>(b) Ghép 学校 từ [学][校][生][先][大]<br>(c) 学校 → chọn Hán Việt: HỌC HIỆU / HỌC SINH / ĐẠI HỌC<br>(d) Ghép HỌC HIỆU từ [HỌC][HIỆU][SINH][TIÊN]<br>(e) Củng cố: 学校 → chọn nghĩa | 5 điểm, có điểm từ (a), (b), (c) và (d); (e) là câu củng cố (V7) |
| 5 | Ghép nghĩa của がっこう từ [trường][học][sinh][đại] · hoặc chọn nghĩa trong 6 đáp án<br>Gõ Kana của "Trường học": gõ `gakkou` → がっこう<br>Gõ Hán Việt của 学校 → "học hiệu" · hoặc chọn/ghép HỌC HIỆU<br>Kanji: ghép 学校 không gợi ý · hoặc chọn 学校 trong 6 cách viết | 5 điểm, mỗi Skill S1–S4 có ≥1 điểm (V7) |

Kết nối với database: xem §10.6.

So khớp đáp án tự do (PROPOSED, dựa trên `normalizeAnswer` đã có): Hán Việt bỏ dấu, không phân biệt hoa thường, gộp khoảng trắng; Kana so khớp sau khi đổi Romaji bằng `wanakana`. Không có gõ nghĩa tiếng Việt nên không cần xử lý đồng nghĩa (V7).

### 5.6 Từ chỉ có Kana

| Trường hợp | Ví dụ | Skill bắt buộc | Stage |
| --- | --- | --- | --- |
| Từ Hiragana thuần | これ — kore — Cái này | S1, S2 | 1 → 2 → 5 |
| Từ Katakana (ngoại lai) | テレビ — terebi — Ti vi | S1, S2 (Katakana) | 1 → 2 → 5 |
| Từ có Kanji + okurigana | 休む — やすむ — Nghỉ — HƯU | S1–S4 | 1 → 5 |

- Từ chỉ có Kana bỏ qua Stage 3–4 và Stage 5 chỉ kiểm tra S1, S2 — CONFIRMED.
- Từ Katakana: S2 dùng **đúng Katakana** của từ — mảnh ghép là Katakana, gõ Romaji ra Katakana — CONFIRMED (V7, OD-11).
- Từ có okurigana (休む): Kanji Assembly ghép **phần Kanji**, phần kana đi kèm giữ cố định; Hán Việt chỉ tính phần Kanji (HƯU) — CONFIRMED (V7, OD-11).
- Từ chỉ có Kana có duy nhất card nghĩa–hira và **giữ card này vĩnh viễn** (§7.4) — CONFIRMED (V7).

---

## 6. Daily Lesson System

### 6.1 Bài học hôm nay và phiên ~5 phút — V7, đã được thay bởi §18

Mỗi ngày người học bấm **"Bắt đầu học hôm nay"**. Hệ thống dựng nội dung trong ngày theo thứ tự:

1. **Card FSRS đến hạn** (gồm card dồn từ hôm trước) — tối đa **trần review/ngày** (mặc định 120).
2. **Từ đang học dở Stage** từ các ngày trước.
3. **Từ mới** theo thứ tự lộ trình (`sort_order`) — theo quota (mặc định 20 từ/ngày), **chỉ mở khi số card due đầu ngày < ngưỡng** (mặc định 80).

| Ví dụ (ngưỡng 80, trần 120) | Hôm nay |
| --- | --- |
| 50 card due | 50 review + 20 từ mới |
| 100 card due | 100 review, 0 từ mới |
| 150 card due | 120 review (chạm trần), 0 từ mới; 30 card còn lại sang ngày sau |

- Nội dung trên được chia thành các **phiên ~5 phút**. Hết một phiên có thể nghỉ hoặc làm phiên tiếp; tiến độ trong ngày được giữ. Người học **phải hoàn thành hết các phiên trong ngày**.
- **Chế độ** (Settings): *Xen kẽ* (mặc định) — câu review và câu học trộn chung một hàng đợi; *Review trước* — làm hết review rồi mới học.
- **Luật trộn hàng đợi:** không có 2 câu liền nhau cùng dạng bài; cùng một từ cách nhau ít nhất 4 câu; chèn **vòng boss** (Speed Matching 30 giây) khoảng mỗi 25 câu khi hôm nay đã có ít nhất 6 từ.
- Ngày tính theo giờ Việt Nam (UTC+7); dữ liệu lưu UTC — CONFIRMED (V7, OD-19).

### 6.2 Lesson completion

| Khái niệm | Định nghĩa | Nhãn |
| --- | --- | --- |
| Lesson completed | Đã trả lời hết câu của phiên ~5 phút. | CONFIRMED (V7) |
| Bài học hôm nay hoàn thành | Đã làm hết review trong trần và các từ của hôm nay. | CONFIRMED (V7) |
| Stage completed (của một từ) | Checkpoint Stage đó đạt. | CONFIRMED |
| Initial learning complete (của một từ) | Checkpoint Stage 5 đạt. | CONFIRMED |

Một Lesson hoàn thành **không** đòi hỏi từ nào cũng lên Stage — CONFIRMED (FR-DL-03).

### 6.3 Stage progression

- Tiến độ Stage là **per Vocabulary** và được lưu bền vững.
- Một từ có thể ở Stage 2 suốt nhiều Lesson cho tới khi đạt checkpoint.
- Không cho nhảy tự do giữa các Stage dựa trên chỉ số UI. (Source v0 hiện cho phép bấm `StageTrack` để nhảy bất kỳ bước — xem §12.6 mâu thuẫn C-05.)

### 6.4 Pause / Resume — CONFIRMED (V7)

- Attempt và review được ghi ngay khi trả lời → refresh hoặc đổi thiết bị **không mất kết quả** đã có.
- Chọn phương án **B — Session mới từ state** (OD-07): chỉ giữ kết quả đã lưu; mở lại thì tạo hàng câu hỏi mới. Không cần lưu `queue_snapshot`.

### 6.5 Học thêm khi có thời gian — CONFIRMED

Sau khi xong Bài học hôm nay: **"Học thêm"** lấy từ tiếp theo trong lộ trình và **mượn quota của ngày mai** (tối đa trước 1 ngày; vd. hôm nay học thêm 5 thì mai còn 15), vẫn bị ngưỡng due chặn. **Không** kéo review của ngày sau lên sớm vì ôn trước hạn làm giảm hiệu quả FSRS — CONFIRMED (V7).

### 6.6 Vai trò của Learning Queue — CONFIRMED (nguyên tắc)

Learning Queue là bộ máy chọn câu hỏi trong một Lesson:

- Trộn nhiều Vocabulary, Skill và Exercise Type.
- Lặp lại skill chưa đạt **sau khi** đã xen kẽ câu khác.
- Câu đúng nhờ hint hoặc sau khi xem đáp án không tính vào checkpoint độc lập.
- Không reset toàn bộ tiến độ khi sai.
- Hỗ trợ dừng và tiếp tục qua nhiều phiên.

```mermaid
flowchart TD
    A[Bắt đầu Lesson] --> B[Planner chọn tập từ cho phiên<br/>§6.1]
    B --> C[Queue sinh câu hỏi theo Stage/Skill còn thiếu]
    C --> D[Hiển thị câu]
    D --> E{Trả lời}
    E -->|Đúng, độc lập| F[Ghi Attempt hợp lệ]
    E -->|Đúng nhờ hint / xem đáp án| G[Ghi Attempt không tính checkpoint]
    E -->|Sai| H[Ghi Attempt sai; lên lịch lặp lại sau vài câu]
    F --> I{Checkpoint Stage đạt?}
    I -->|Có| J[Lên Stage tiếp; cập nhật queue]
    I -->|Chưa| K[Cần thêm lượt xen kẽ]
    G --> K
    H --> K
    J --> L{Mục tiêu phiên đạt / hết queue?}
    K --> L
    L -->|Chưa| C
    L -->|Rồi| M[Màn hình hoàn thành:<br/>Học thêm / Review / Home]
```

Thuật toán chọn câu chi tiết — **PENDING** (OD-03).

### 6.7 Daily Session Planner — trạng thái V7

| Câu hỏi | Trạng thái |
| --- | --- |
| Lộ trình chủ đề hay động? | **CONFIRMED (V7):** lộ trình từ mới cố định theo `sort_order`; nội dung từng ngày tính động (§6.1). OD-01 đóng. |
| Giới hạn từ mới/ngày, review/ngày? | **CONFIRMED (V7):** 20 / 120, ngưỡng due 80, chỉnh trong Settings. OD-08 đóng. |
| Ngày học và timezone? | **CONFIRMED (V7):** giờ Việt Nam UTC+7. OD-19 đóng. |
| Số câu mỗi phiên ~5 phút; cách chia nội dung ngày thành phiên | PROPOSED: ước lượng theo số câu, tinh chỉnh khi test. |
| Ưu tiên từ nào trong số từ đang học dở? | PENDING (gợi ý: gần qua Stage trước, rồi lâu chưa gặp). |
| Lesson cho module Kanji độc lập | Sau MVP (OD-05). |

---

## 7. FSRS Review System

### 7.1 Mục tiêu — CONFIRMED

Duy trì trí nhớ dài hạn bằng lịch FSRS. **V7:** review là phần bắt buộc của "Bài học hôm nay" (§6.1), không còn là module mở riêng.

### 7.2 Review lifecycle

```mermaid
sequenceDiagram
    participant U as Người học
    participant UI as Review UI
    participant S as Server (trusted)
    participant DB as PostgreSQL
    U->>UI: Mở Review
    UI->>S: Lấy due cards
    S->>DB: SELECT cards WHERE due <= now()
    DB-->>UI: Danh sách card đến hạn
    U->>UI: Làm bài tập của card (chọn / ghép / gõ / nghe)
    UI->>S: submitReview(card_id, answer, hint_used, response_ms, event_id)
    S->>S: Chấm đáp án → rating (V7, §7.5)
    S->>S: FSRS tính state/due mới (server time)
    S->>DB: Transaction: update card + insert review_log (idempotent theo event_id)
    S-->>UI: Card tiếp theo
```

- Server/trusted layer chấm đáp án, quyết định thời gian review và lịch mới; browser không gửi FSRS state hay rating — CONFIRMED (V7).
- Submit trùng (cùng event) không reschedule hai lần — CONFIRMED (V7).
- Hai thiết bị submit cạnh tranh không ghi đè bằng state cũ — CONFIRMED (V7).

### 7.3 Card eligibility — CONFIRMED (V8)

**Stage đạt mốc hoàn tất thì tạo card của Stage đó** (§18.3). Stage 3 chỉ có xem nên xem xong là tạo card:

| Qua Stage | Card được tạo |
| --- | --- |
| 1 | — |
| 2 | `vocab.meaning_kana` (nghĩa – hira) |
| 3 (xem xong) | `vocab.kana_hanviet` (hira – Hán Việt) |
| 4 | `vocab.meaning_kanji` (nghĩa – Kanji); `vocab.kanji_meaning_hanviet` (Kanji – nghĩa/Hán Việt) |
| 5 | `vocab.meaning_hanviet` (nghĩa – Hán Việt) |

Từ chỉ có Kana (1 → 2 → 5) chỉ có `vocab.meaning_kana`.

Các phương án đã cân nhắc (lưu lại để tham khảo):

| Phương án | Mô tả | Ưu | Nhược |
| --- | --- | --- | --- |
| E1 | Sau khi đạt Stage 5 (Initial learning complete), tạo toàn bộ card của từ. | Đơn giản, rõ ràng. | Từ kẹt ở Stage 4 lâu không được ôn. |
| E2 | Mỗi card được tạo khi skill tương ứng đạt checkpoint (vd. card Meaning sau Stage 2). | Ôn sớm, chi tiết. | Phức tạp hơn, nhiều card hơn. |
| E3 | Tạo card khi bắt đầu học, nhưng chỉ active khi đạt điều kiện. | Dễ quản lý ID. | Cần trạng thái "suspended/inactive". |

ARCH-03 §7.3 mô tả E1 ("đạt Stage 5 → eligible") — **không còn áp dụng**, V7 chọn E2.

### 7.4 Card taxonomy — CONFIRMED (V7, OD-02)

| Card | Nội dung ôn | Áp dụng | Loại |
| --- | --- | --- | --- |
| `vocab.meaning_kana` | nghĩa ↔ がっこう | Mọi từ | **Giàn giáo** với từ có Kanji: bỏ khi đạt **30 điểm card**. Từ chỉ có Kana: giữ vĩnh viễn |
| `vocab.kana_hanviet` | がっこう ↔ HỌC HIỆU | Từ có Kanji | **Giàn giáo**: bỏ khi đạt **40 điểm card** |
| `vocab.meaning_kanji` | nghĩa → 学校 | Từ có Kanji | Giữ |
| `vocab.kanji_meaning_hanviet` | 学校 → nghĩa / HỌC HIỆU | Từ có Kanji | Giữ |
| `vocab.meaning_hanviet` | nghĩa ↔ HỌC HIỆU | Từ có Kanji | Giữ |
| `kanji.*` | 学 → HỌC / nghĩa | Kanji độc lập | Sau MVP |

- **Điểm card:** review FSRS Again −1, Hard 0, Good +1, Easy +2; practice Again −1, Hard 0, Good +1, **tối đa +3 điểm từ practice mỗi card mỗi ngày**. Điểm card có thể âm.
- Card mới tạo được ôn lần đầu **từ ngày học hôm sau** (không ôn ngay trong ngày vừa học).
- Card bị bỏ (`retired_at`) không còn được lên lịch; lịch sử review vẫn giữ.
- Từ bị người học loại khỏi lộ trình (FR-VO-06): card chuyển `suspended`, khôi phục được.

### 7.5 FSRS scheduling

| Mục | Nhãn |
| --- | --- |
| Thuật toán FSRS; rating Again/Hard/Good/Easy | CONFIRMED |
| Library: `ts-fsrs`, đặt ở lớp riêng (domain module), không nằm trong UI | CONFIRMED (V7, OD-17) |
| Parameters mặc định, có optimize sau không | PENDING (MVP dùng mặc định) |
| Desired retention | PENDING (MVP dùng mặc định của `ts-fsrs`) |
| Giới hạn review/ngày: 120 mặc định, chỉnh trong Settings | CONFIRMED (V7) |
| **Chấm tự động → rating:** sai → Again; đúng nhờ hint → Hard; đúng → Good; Easy = đúng, không hint, dưới 3 giây, **chỉ cho bài gõ hoặc ghép** (trắc nghiệm tối đa Good) | CONFIRMED (V7) |
| Rating hiển thị dự báo interval | Không cần (người học không tự chọn rating) — V7 |

### 7.6 Official Review vs Practice — CONFIRMED

| | Official Review | Practice / Mini-game | Daily Lesson Attempt |
| --- | --- | --- | --- |
| Mục đích | Ôn đúng hạn | Luyện tự do | Học ban đầu |
| Cập nhật FSRS | **Có** | **Không** | Không trực tiếp |
| Lưu | `review_logs` | `practice_logs` | `learning_attempts` |
| Ảnh hưởng checkpoint | Không | Không | Có (điểm stage) |
| Cộng **điểm card** *(V7)* | Có: −1 / 0 / +1 / +2 | Có: −1 / 0 / +1 | Không |
| Ảnh hưởng skill strength | PENDING | PENDING | Có |

### 7.7 Card Taxonomy — trạng thái V7

1. Số card mỗi Vocabulary: tối đa 5 (§7.4) — CONFIRMED (V7).
2. Card cho từ chỉ có Kana: 1 card `vocab.meaning_kana`, giữ vĩnh viễn — CONFIRMED (V7).
3. Card Kanji độc lập trùng mục tiêu với card của từ: để module Kanji (sau MVP).
4. Sibling burying: **không** — card cùng một từ đến hạn cùng ngày đều được hiện — CONFIRMED (V7).
5. Định dạng trả lời: bài tập do máy chấm, không tự đánh giá — CONFIRMED (V7).
6. Card eligibility: E2 (§7.3) — CONFIRMED (V7).

---

## 8. Practice & Gamification

### 8.1 Các dạng bài tập và mini-games — CONFIRMED (danh sách)

| Mini-game | Skill | Mô tả ngắn | Hiện trạng source |
| --- | --- | --- | --- |
| Vocabulary Matching | S1/S2 | Nối từ với nghĩa. | Chưa có riêng |
| Kana Assembly | S2 | Ghép Kana. | Có exercise trong session, chưa là game |
| Kanji Assembly | S3 | Ghép cách viết Kanji. | Có exercise trong session, chưa là game |
| Hán Việt Assembly | S4 | Ghép âm Hán Việt. | Chưa có |
| Speed Matching | S1/S2 | Nối nhanh trong thời gian giới hạn. | **IMPLEMENTED (UI demo)**: 60 giây, mock data, không lưu |
| Recall Challenge | S1–S4 | Gõ đáp án nhanh. | Chưa có (v0 có card "Recall Sprint" placeholder) |

Source v0 còn có card "Rapid Fire" (placeholder) và "Word Builder" (link sang learning session) — chưa nằm trong danh sách CONFIRMED (xem C-08).

**Phạm vi MVP — CONFIRMED (V7, OD-15):** chỉ **Speed Matching**, dùng ở hai nơi: chế độ Luyện tập (60 giây) và **vòng boss** trong Bài học hôm nay (30 giây). Các mini-game khác và Rapid Fire: sau MVP.

### 8.2 Yêu cầu Practice — CONFIRMED

- Luyện tập tự do theo kỹ năng.
- Lưu kết quả luyện tập.
- Không trực tiếp thay đổi lịch FSRS.

- Chỉ dùng từ đã học; ưu tiên Card lâu chưa ôn — CONFIRMED (V7).
- Kết quả cộng **điểm card** (§7.6) nhưng không đổi `due` — CONFIRMED (V7).
- PROPOSED: game settings thật sự tác động game và được lưu.

### 8.3 XP / Progress

| Mục | Nhãn |
| --- | --- |
| UI gamified (XP, streak, achievement, mascot) | CONFIRMED (định hướng UI) |
| Công thức XP | PENDING (v0 demo: `XP = số câu đúng × 10`) |
| Streak | Ngoài MVP (V7) |
| Hiệu ứng nhỏ: thẻ "lên stage" khi một từ qua Stage, lật thẻ がっこう → 学校 ở Stage 3, màn "Xong hôm nay" | CONFIRMED (V7) |
| Achievement system | PROPOSED P1 |
| Practice có ảnh hưởng weak-skill signal | Không, đã bỏ từ yếu (OD-10) |

---

## 9. Technical Architecture

### 9.1 Stack — quyết định vs đã tích hợp

| Thành phần | Quyết định | Trạng thái trong source |
| --- | --- | --- |
| Next.js App Router | CONFIRMED | IMPLEMENTED — `next` 16.4.0 |
| React + TypeScript | CONFIRMED | IMPLEMENTED — React 19, TS 5.7.3, `strict` |
| Tailwind CSS | CONFIRMED | IMPLEMENTED — Tailwind 4.3.3 |
| pnpm | CONFIRMED | IMPLEMENTED — `pnpm@12.3.4`, `pnpm-lock.yaml` |
| Supabase | CONFIRMED | **Chưa tích hợp** — không có dependency/client |
| PostgreSQL | CONFIRMED (qua Supabase) | **Chưa tích hợp** |
| Supabase Auth | CONFIRMED | **Chưa tích hợp** — không có auth/protected route |
| Next.js full-stack (BFF), không backend riêng | CONFIRMED (ADR-001 Accepted) | Chưa có server code nghiệp vụ |
| `@supabase/supabase-js` + `@supabase/ssr`, `server-only` | PROPOSED (ARCH-03) | Chưa có |
| Schema validator (vd. Zod) | PROPOSED (ARCH-03) | Chưa có |
| FSRS library | CONFIRMED (V7): `ts-fsrs` | Chưa có; interval hard-code |
| Nhập Kana | CONFIRMED (V7): `wanakana` (Romaji → Kana/Katakana) | Chưa có |
| Phát âm | CONFIRMED (V7): Web Speech API, đọc reading Kana, ẩn nút loa khi thiết bị không có giọng `ja-JP` | Chưa có |
| Test framework | PENDING (OD-21) | Chưa có |
| Hosting/Deployment | CONFIRMED (V7): Vercel + Supabase Cloud; project **dev và prod tách riêng**; CI GitHub Actions (lint, typecheck, test) | Có `@vercel/analytics` (giữ/bỏ: PENDING OD-25) |
| UI primitives | IMPLEMENTED | Base UI, shadcn config, Lucide icons |

Không đề xuất thay thế stack (PHP, Firebase, MongoDB…).

> **Lưu ý Next.js 16:** `AGENTS.md` cảnh báo phiên bản Next.js này có breaking changes so với kiến thức phổ biến; trước khi viết code phải đọc hướng dẫn trong `node_modules/next/dist/docs/`.

### 9.2 Frontend / Backend responsibilities — PROPOSED (theo ARCH-03 §4)

Bảng đầy đủ và quy tắc ranh giới client/server: `docs/architecture.md` §4. Tóm tắt:

| Lớp | Trách nhiệm |
| --- | --- |
| Client Components (v0) | Tương tác, feedback tạm thời bằng hàm grading thuần; gửi **sự kiện** (answer, `hintUsed`, `revealed`, `clientEventId`), không gửi kết luận. |
| Server Components | Đọc qua DAL, truyền DTO tối thiểu. |
| Server Actions | Mutation từ UI: `submitAttempt`, `submitReview`, `updateSettings`… Tự kiểm tra auth trong từng action. (ADR-005 Proposed) |
| Route Handlers | Đăng xuất (`/auth/signout`). Đăng nhập/đăng ký dùng Server Functions. V7: không có import/backup trong MVP. (ADR-005 Proposed) |
| `proxy.ts` | Refresh session cookie, redirect optimistic — **không** phải lớp authorization chính (Next.js 16 đổi `middleware` → `proxy`). |
| Data Access Layer (`server-only`) | `getClaims()` → authorization → query → DTO; gọi domain module. (ADR-004 Proposed) |
| Domain modules (pure TS) | Grading, checkpoint evaluation, Learning Queue, FSRS adapter; không I/O; unit test. (ADR-007 Proposed) |
| PostgreSQL + RLS | Nguồn sự thật; RLS `auth.uid()` trên mọi bảng user-owned; transaction/RPC cho review atomic (D-04 PENDING). |

Server-authoritative: grading, checkpoint và FSRS được tính lại trên server (ADR-006 Proposed). Mức độ gửi đáp án xuống client để feedback tức thì: PENDING (OD-24 / ARCH-03 D-07).

### 9.3 Authentication — CONFIRMED (V7)

- Provider: Supabase Auth — CONFIRMED.
- Phương thức: **username + mật khẩu**, không email — Supabase provider Email với địa chỉ nội bộ `username@users.projap.invalid`; "Confirm email" tắt — CONFIRMED (V7, OD-18; đổi từ Google ngày 2026-11-04).
- **Nhiều người học**: ai cũng tự đăng ký được; tài khoản mới tự có settings mặc định (trigger database) — CONFIRMED (V7). (Thay đề xuất "chỉ một tài khoản" của ARCH-03.)
- Quên mật khẩu: không có tự phục hồi qua email; admin đặt lại trong Supabase Dashboard. Chi tiết: `docs/security.md`.
- Session cookie qua `@supabase/ssr`, refresh trong `proxy.ts`, authorization bằng `getClaims()` (không dùng `getSession()` để authorize) — PROPOSED (ADR-003).
- Chỉ publishable/anon key được `NEXT_PUBLIC_`; service-role key không dùng ở request path, **chỉ dùng cho `pnpm seed`** trên máy dev/CI — CONFIRMED (V7).
- Mọi mutation gắn identity từ session trusted; client không tự chọn `user_id` — PROPOSED.
- Secret/service key không vào client bundle hoặc Git — PROPOSED (bắt buộc an toàn). `.gitignore` đã bỏ qua `.env*` (IMPLEMENTED).

### 9.4 Data flow — PROPOSED

```mermaid
flowchart LR
    B[Browser<br/>v0 components] -- "navigation" --> SC[Server Components]
    B -- "attempt / review / settings" --> SA[Server Actions]
    B -- "auth callback" --> RH[Route Handlers]
    PX[proxy.ts<br/>refresh cookie] -.-> SC
    SC --> DAL[DAL server-only<br/>getClaims → authz → DTO]
    SA --> DAL
    RH --> DAL
    DAL --> DOM[Domain modules<br/>grading · checkpoint · queue · FSRS]
    DAL --> SB[(Supabase PostgreSQL + RLS)]
    PX -. refresh .-> AUTH[Supabase Auth]
    DAL -. verify claims .-> AUTH
```

Sequence diagram chi tiết cho đăng nhập, mở phiên học, ghi attempt, submit review và Dashboard: `docs/architecture.md` §7.

### 9.5 Project structure

**IMPLEMENTED (hiện tại):**

```text
nihongo-app-design/
├── AGENTS.md                  # Next.js agent rules (tự sinh bởi next dev)
├── app/
│   ├── layout.tsx             # fonts Inter + Noto Sans JP, dark viewport, Vercel Analytics
│   ├── globals.css            # Dark Theme tokens
│   ├── (main)/                # shell: sidebar + mobile nav
│   │   ├── page.tsx           # Dashboard
│   │   ├── learn/ library/ review/ practice/ progress/ settings/
│   ├── learn/session/         # full-screen learning session (?mode=vocab|kanji)
│   ├── review/session/        # full-screen review
│   └── practice/speed-matching/
├── components/
│   ├── dashboard/ learning/ (steps/) library/ nav/ practice/ review/ settings/ ui/
│   └── action-button.ts page-header.tsx progress-bar.tsx sparkles.tsx
├── lib/
│   ├── learning-engine.ts     # shuffle, normalizeAnswer, step builders (mock-driven)
│   ├── mock-data.ts           # 16 vocab, 12 kanji, 8 review cards, profile mock
│   ├── speed-matching.ts  tones.ts  types.ts  utils.ts
├── docs/  ui-audit.md  mvp-scope.md  (untracked)  + PROJECT_SPEC.md
└── public/                    # icons, mascot images
```

**PROPOSED (bổ sung khi triển khai, chưa chốt):**

```text
lib/domain/       # learning queue, checkpoint rules, FSRS adapter (pure, tested)
lib/data/         # Supabase data access
lib/supabase/     # client/server factories
supabase/migrations/
docs/adr/         # Architecture Decision Records
```

### 9.6 Rủi ro kỹ thuật đã biết

- `next.config.mjs` đặt `typescript.ignoreBuildErrors: true` — IMPLEMENTED; cần gỡ trước khi coi build là quality gate.
- `package.json` có `name: "my-project"`, metadata title "Nihongo" — tên chưa thống nhất với "Projap".
- Chưa có script `lint`, `typecheck`, `test`.

---

## 10. Database Design Overview

> **Toàn bộ schema trong mục này là PROPOSED.** Chưa có bảng, migration hay Supabase project nào trong source. ERD chi tiết và FSRS Card Taxonomy **chưa chốt** — mục này chỉ mô tả các thực thể và quan hệ cần có để task DB-01 thiết kế chi tiết.

### 10.1 Vocabulary và Kanji (master content)

| Thực thể | Trường chính (PROPOSED) | Ghi chú |
| --- | --- | --- |
| `vocabulary` | `id` (**ID ổn định** từ file seed, vd. `n5-gakkou`), `written` (nullable — Kanji spelling), `kana`, `romaji` (`gakkou`), `meaning_vi`, `han_viet` (nullable), `jlpt_level`, `sort_order` (lộ trình), `is_kana_only`, `emoji` (nullable) | V7: thêm `sort_order`, `is_kana_only`, `emoji`; seed upsert theo `id`. Nhiều nghĩa: mảng hay bảng riêng (PENDING, xem DATA-04). |
| `kanji` | `id`, `character` (unique), `han_viet`, `meanings`, `onyomi[]`, `kunyomi[]`, `stroke_count`, `components[]`, `jlpt_level` | Phạm vi readings PENDING. |
| `vocabulary_kanji` | `vocabulary_id`, `kanji_id`, `position` | N–N; quan hệ theo ID, không theo text hiển thị. |

Kana pieces cho Assembly (`kanaPieces` trong v0): lưu sẵn hay sinh tự động (vd. tách `しゃ`, `びょ` thành một mảnh) — PENDING.

### 10.2 Learning Session

| Thực thể | Trường chính (PROPOSED) |
| --- | --- |
| `learning_sessions` | `id`, `user_id`, `study_date` (ngày giờ VN), `status` (`active`/`completed`/`abandoned`), `started_at`, `completed_at` — V7: không cần `queue_snapshot` (OD-07 = B) |
| `learning_attempts` | `id`, `user_id`, `session_id`, `vocabulary_id`, `stage`, `skill`, `exercise_type`, `is_correct`, `hint_used`, `response_ms`, `points` (−1/0/+1), `counted` (thỏa giãn cách và giới hạn ngày), `client_event_id` (idempotency), `answered_at` |

`learning_attempts` là append-only; mọi checkpoint/progress phải truy vết được về đây.

### 10.3 Vocabulary / Skill Progress

| Thực thể | Trường chính (PROPOSED) |
| --- | --- |
| `vocabulary_progress` | `user_id`, `vocabulary_id`, `current_stage` (1–5), `stage_points`, `stage_points_today` + `points_date`, `stage_n_passed_at`, `initial_learning_completed_at`, `excluded_at` (loại khỏi lộ trình), `rules_version` |
| `user_settings` *(V7)* | `user_id`, `new_per_day` (5, V4), `review_cap` (120), `unlock_threshold` (80), `mode` (`mixed`/`review_first`), `borrowed_new_count` + `borrowed_for_date` |
| `vocabulary_skill_progress` | `user_id`, `vocabulary_id`, `skill` (S1–S4), `checkpoint_state` (theo Stage), `strength` (cách tính PENDING), `last_attempt_at`, `correct_streak` |

Phân tách rõ checkpoint (không mất) và strength (biến động) — CONFIRMED về nguyên tắc.

### 10.4 Practice Logs

| Thực thể | Trường chính (PROPOSED) |
| --- | --- |
| `practice_sessions` | `id`, `user_id`, `game_type`, `settings`, `score`, `accuracy`, `duration_ms`, `started_at`, `ended_at` |
| `practice_logs` | `id`, `practice_session_id`, `vocabulary_id`/`kanji_id`, `skill`, `is_correct`, `response_ms`, `answered_at` |

Không có foreign key hoặc trigger nào từ practice sang FSRS — CONFIRMED về hành vi.

### 10.5 Cards / Card Progress / Review Logs

| Thực thể | Trường chính (PROPOSED) |
| --- | --- |
| `review_cards` | `id`, `user_id`, `vocabulary_id`, `card_type` (5 loại §7.4), `status` (`active`/`suspended`/`retired`), `card_points`, `retired_at`, `created_at` |
| `review_card_state` (hoặc gộp vào `review_cards`) | `state` (New/Learning/Review/Relearning), `due`, `stability`, `difficulty`, `elapsed_days`, `scheduled_days`, `reps`, `lapses`, `last_review`, `version` (optimistic lock) |
| `review_logs` | `id`, `card_id`, `user_id`, `rating`, `state_before`, `state_after`, `reviewed_at` (server time), `fsrs_version`, `client_event_id` (unique) |

### 10.6 Ví dụ quan hệ với `学校`

```text
vocabulary
  id=v-gakkou  written=学校  kana=がっこう  romaji=gakkou  meaning_vi=Trường học  han_viet=HỌC HIỆU  jlpt=N5

kanji
  id=k-gaku  character=学  han_viet=HỌC
  id=k-kou   character=校  han_viet=HIỆU

vocabulary_kanji
  (v-gakkou, k-gaku, position=0)
  (v-gakkou, k-kou,  position=1)
  -- 学 cũng liên kết với 学生, 大学; 校 có thể liên kết với các từ khác

vocabulary_progress (user U)
  (U, v-gakkou, current_stage=4, stage2_passed_at=..., initial_learning_completed_at=null)

vocabulary_skill_progress (user U)
  (U, v-gakkou, S1 Meaning,  stage2 checkpoint ✓)
  (U, v-gakkou, S2 Kana,     stage2 checkpoint ✓)
  (U, v-gakkou, S3 Kanji,    1/2 lượt độc lập — recognition ✓, assembly ✗)
  (U, v-gakkou, S4 Hán Việt, 0/2)

learning_attempts (một vài dòng)
  (session L7, v-gakkou, stage=4, S3, kanji_recognition, correct, no hint)   -> counts
  (session L7, v-gakkou, stage=4, S3, kanji_assembly,    wrong)              -> requeue
  (session L7, v-gakkou, stage=4, S4, hanviet_recognition, correct, hint)    -> not counted

review_cards  (V7: tạo khi qua stage — ở Stage 4 nên đã có 2 card)
  (U, v-gakkou, vocab.meaning_kana, card_points=12)  (U, v-gakkou, vocab.kana_hanviet, card_points=3)

practice_logs
  (speed_matching, v-gakkou, S1, correct, 820 ms)   -- không đổi due; +1 card_points (V7)
```

### 10.7 Bảo mật dữ liệu — PROPOSED

- Mọi bảng learner-owned có `user_id` và RLS `user_id = auth.uid()`.
- Master content (`vocabulary`, `kanji`, `vocabulary_kanji`): dùng chung cho mọi người học; **chỉ SELECT** với user đã đăng nhập; chỉ `pnpm seed` (service role) được ghi — CONFIRMED (V7).

### 10.8 Schema đề xuất vs đã triển khai

| Hạng mục | Trạng thái |
| --- | --- |
| Types TS cho `VocabItem`, `KanjiItem`, `ReviewCard`, `LearningStep` | IMPLEMENTED (`lib/types.ts`), dạng mock — `VocabItem.word` bắt buộc, có `strength` hard-code |
| Bảng PostgreSQL | Chưa có |
| Migrations | Chưa có |
| RLS policies | Chưa có |
| ERD chi tiết | PENDING (task DB-01) |

---

## 11. UI/UX Requirements

### 11.1 Design philosophy — CONFIRMED

Dark Modern, Minimalist, Gamified. Tập trung vào nội dung tiếng Nhật lớn, rõ; phản hồi ngay (đúng/sai), cảm giác tiến bộ (progress bar, XP, completion screen, mascot).

### 11.2 Dark Theme hiện tại — IMPLEMENTED

- Token trong `app/globals.css`: `--background #0f1115`, `--card #171a21`, `--foreground #f5f7fb`, `--primary #8b7cff`, cùng `cyan`, `pink`, `yellow`, `success`, `error`, `subtle`.
- `color-scheme: dark`, `themeColor #0F1115`.
- Font: Inter (latin + vietnamese) và Noto Sans JP (`font-jp`).
- Animation: `shake`, `pop`, `twinkle`; `tw-animate-css`.
- Semantic tones: `lib/tones.ts`.

Không thêm Light/Kawaii theme hay redesign trong MVP — PROPOSED (PLAN-01 Out of Scope).

### 11.3 Responsive — IMPLEMENTED (shell), yêu cầu P0

- Desktop: sidebar (`app-sidebar.tsx`). Mobile: top bar + bottom nav.
- Kiểm tra overflow ở viewport ~320 px trong Vocabulary Session (rủi ro từ ARCH-02).

### 11.4 Navigation — IMPLEMENTED

| Nhóm | Mục |
| --- | --- |
| Primary | Home `/`, Learn `/learn`, Review `/review`, Practice `/practice` |
| Secondary | Library `/library`, Progress `/progress`, Settings `/settings` |
| Full-screen | `/learn/session?mode=vocab|kanji`, `/review/session`, `/practice/speed-matching` |

Không có route `/kanji` riêng; module Kanji hiện đi qua `?mode=kanji`. Route cho Daily Lessons V6 — PENDING (có thể giữ `/learn/session`).

### 11.5 Learning session UI

- Header: nút thoát, nhãn, progress bar — IMPLEMENTED (`session-header.tsx`).
- Exercise panel + footer Check/Continue + feedback đúng/sai + giải thích — IMPLEMENTED.
- Stage track — IMPLEMENTED nhưng theo 7 bước v0 và cho nhảy tự do; cần đổi sang 5 Stage V6 và chỉ hiển thị, không cho nhảy (PROPOSED).
- Hint/"xem đáp án" có chủ ý: chưa có trong v0 — `prompt.hint` (nghĩa) luôn hiển thị ở Kana Assembly và Kanji Choice (UX-01 FG-09). Cần chuyển thành hành động có ghi nhận `hint_used`/`answer_revealed` (PROPOSED).
- Stage 1 phải chỉ hiện Hiragana, Romaji, Meaning; flashcard v0 hiện Kanji ở mặt trước và Hán Việt ở mặt sau (UX-01 FG-03) — cần đổi nội dung, không đổi visual.
- Exit trong session là link thẳng, không lưu (UXI-02); an toàn khi mỗi Attempt được lưu ngay.
- Trạng thái hệ thống: chưa có `loading.tsx`, `error.tsx`, `not-found.tsx`; Review rỗng hiện `NaN%` (UXI-07, UXI-08). Cần empty/loading/error state theo từng route khi nối dữ liệu thật.
- Ngôn ngữ UI: **giữ tiếng Anh**, `<html lang="en">` — CONFIRMED (V7, OD-26). Nội dung học (nghĩa, Hán Việt) vẫn là tiếng Việt.
- Danh sách UX issue có ưu tiên: `docs/ux-flow-audit.md` §8 (UXI-01…UXI-22); V5 gap: §7.2 (FG-01…FG-14).
- Completion screen: accuracy, items, XP, Start Review / Home / Restart — IMPLEMENTED (UI demo). V7: sau mỗi phiên "Phiên tiếp / Nghỉ"; sau cả ngày màn "Xong hôm nay" + "Học thêm" (FR-DL-09) — CONFIRMED (V7).
- V7 bổ sung: phản hồi đúng/sai hiện màu và đáp án đúng; nút loa phát âm; thẻ "lên stage"; lật thẻ ở Stage 3; emoji minh họa khi có — CONFIRMED (V7).
- Review: reveal bằng Space/Enter, rating phím 1–4 — IMPLEMENTED (UI demo). V7: review chuyển sang bài tập máy chấm, không còn tự chọn rating.
- Nhập tiếng Nhật: input có xử lý IME composition (`isComposing`) — IMPLEMENTED.

### 11.6 Reuse component hiện có — CONFIRMED (định hướng)

Thay nguồn dữ liệu và callback ở boundary, không viết lại UI. Danh sách component nên giữ: xem `docs/ui-audit.md` §4 và §10. Không giữ làm production truth: mock ID cố định, interval hard-code, `strength`/retention giả, forecast tĩnh, settings/progress chỉ trong component state.

---

## 12. Current Project Status

> **Ghi chú V7:** mục §12 phản ánh trạng thái source ngày 2026-10-16. Tiến độ task hiện hành theo tab "Tasks v2" của Google Sheet kế hoạch; mã task trong sheet (PLAN-02, ENG-01, DB-03…) thay cho bộ mã ARCH-03 ở §15.

### 12.1 Những gì đã kiểm tra trong source (2026-10-16)

- Repository: `~/Projects/japanese-learning/nihongo-app-design` (thư mục cha còn `nihongo-app-design.zip` và thư mục `vocabulary/` rỗng).
- Git: branch hiện tại `docs/mvp-scope`; các branch `main`, `docs/arch02-plan01`, `docs/mvp-scope`, `origin/main` đều trỏ tới commit duy nhất `afbd50d`.
- Tracked: 76 file từ commit v0, không file tracked nào bị sửa. Untracked: `docs/ui-audit.md`, `docs/mvp-scope.md`, `docs/architecture.md`, `docs/ux-flow-audit.md`, `docs/PROJECT_SPEC.md` (và `next-env.d.ts`, đã được `.gitignore`).
- Đã đọc: `AGENTS.md`, `package.json`, `next.config.mjs`, `.gitignore`, toàn bộ 4 tài liệu trong `docs/`, `lib/*.ts`, toàn bộ page trong `app/`, các component session/review/practice/library/settings/nav.
- Không tồn tại: `CLAUDE.md` (ARCH-03 dự kiến thêm ở GIT-03), `app/api/`, `proxy.ts`, Supabase/DB client, test, `.env.example`.
- Giới hạn kiểm tra: không chạy `pnpm dev`/build và không chạy lệnh `git` trực tiếp; trạng thái Git được suy ra từ `.git/HEAD`, refs và `.git/index`.

### 12.2 Chức năng đã có (IMPLEMENTED — chỉ UI/logic client)

- App shell responsive + navigation + Dark Theme.
- 5 loại exercise component: Flashcard, Kanji Intro, Choice, Assembly (kana/kanji, có `joiner`), Recall (có xử lý IME).
- Helper thuần: deterministic `shuffle`, `normalizeAnswer` (bỏ dấu tiếng Việt), `isRecallCorrect`, `jpSizeClass`.
- Review session UI với 4 rating và phím tắt.
- Speed Matching: timer, chọn cặp, score/combo/mistake.
- Library: tab + search trong memory.

### 12.3 Chức năng demo/mock

| Khu vực | Giới hạn |
| --- | --- |
| Dashboard, Learn overview, Review overview, Progress | Số liệu từ `lib/mock-data.ts` hoặc hard-code |
| Learning session | Vocab cố định `v-gakkou`, `v-jikan`; Kanji cố định `k-gaku`, `k-yasu`, `k-mei`; 7 bước tuyến tính/item; kết quả trong `useState` |
| Review session | Queue mock 8 card; interval `<1m/6m/1d/4d` hard-code; không lưu |
| Speed Matching | 60 giây hard-code; mock vocab; không lưu |
| Settings | Chỉ React state |
| Rapid Fire, Recall Sprint | Placeholder trỏ về `/practice` |

### 12.4 Chức năng chưa triển khai

Supabase/PostgreSQL/Auth; persistence; sync; Learning Queue; 5-Stage model V6; checkpoint; Skill S4 Hán Việt trong flow Vocabulary (chỉ hiện trong explanation); Free Recall Meaning và Hán Việt; hint tracking; FSRS thật; card generation; practice logs; Vocabulary Matching, Hán Việt Assembly, Recall Challenge; import CSV/JSON; backup/restore; xử lý từ chỉ có Kana; module Kanji độc lập theo V6; tests.

### 12.5 Trạng thái task

| Task | Trạng thái | Bằng chứng |
| --- | --- | --- |
| GIT-01 | Hoàn thành (bằng chứng gián tiếp) | Repo có commit `afbd50d` và remote `origin`; `ui-audit.md` §11 tham chiếu audit GIT-01 |
| ARCH-02 — UI/source audit | **Hoàn thành** (người dùng xác nhận) | `docs/ui-audit.md` (untracked) |
| PLAN-01 — MVP scope | **Hoàn thành** (người dùng xác nhận) | `docs/mvp-scope.md` (untracked) |
| ARCH-03 — Kiến trúc | **Hoàn thành** (người dùng xác nhận) | `docs/architecture.md` (untracked; header ghi "Draft để chủ dự án review") |
| UX-01 — Audit user flow | **Hoàn thành** (người dùng xác nhận) | `docs/ux-flow-audit.md` (untracked; header ghi "Draft để chủ dự án review") |
| PROJECT_SPEC.md | Bản này — chờ review | `docs/PROJECT_SPEC.md` (untracked) |
| GIT-03, SPEC-01…03, QA-01, DB-01, AUTH-01, DATA-01, LEARN-01, REVIEW-01, DASH-01, TODAY-01, BACKUP-01, LIB-01, SETTINGS-01, PRACTICE-01 | Chưa bắt đầu | Task do ARCH-03 §10.1 đề xuất; không có code/commit tương ứng |

Lưu ý: bốn tài liệu ARCH-02, PLAN-01, ARCH-03, UX-01 **chưa được commit** (mọi branch vẫn ở `afbd50d`). Header của chúng vẫn ghi "Draft", trong khi chủ dự án đã xác nhận hoàn thành — nên cập nhật header khi commit (GIT-03).

### 12.6 Mâu thuẫn giữa tài liệu cũ / source và V6

| ID | Nguồn cũ | Nội dung cũ | V6 (ưu tiên) | Cần chủ dự án kiểm tra |
| --- | --- | --- | --- | --- |
| C-01 | PLAN-01 §9 Q1, §10 | Data/auth platform là Open Decision | Supabase + PostgreSQL + Supabase Auth đã CONFIRMED | Cập nhật PLAN-01 hoặc ghi ADR |
| C-02 | PLAN-01 §2.5, §3, P0-5 | "Không ép Lesson cố định", "free learning queue", người học chọn Vocabulary/Kanji, không có lesson | Có Daily Lessons ~5 phút (Duolingo); Learning Path chủ đề đang cân nhắc | Xác nhận Daily Lesson thay cho "free learning session"; Learning Path có trái nguyên tắc "không ép thứ tự" không |
| C-03 | PLAN-01 §3, Q14 | Practice không reschedule FSRS là *đề xuất* | CONFIRMED | — |
| C-04 | Source `VOCAB_STAGES` | 7 bước/item: Introduction, Hiragana recognition, Kana assembly, Kanji introduction, Kanji recognition, Kanji assembly, Recall; mỗi bước 1 câu | 5 Stage với checkpoint nhiều lượt, xen kẽ | Refactor learning engine |
| C-05 | Source `StageTrack` | Cho nhảy tự do giữa các bước | Stage progression theo checkpoint | Giữ khả năng xem lại không? |
| C-06 | Source vocab flow | Không có Hán Việt Recognition/Assembly/Recall; Recall chỉ Meaning → Reading; không có Meaning recognition | S4 Hán Việt là Skill bắt buộc; Free Recall cho Meaning, Kana, Hán Việt | — |
| C-07 | Source Recall | Chấp nhận Romaji như đáp án Kana; mock dùng `gakkou` | Romaji chỉ là hỗ trợ; ví dụ dùng `gakkō` | OD-12 |
| C-08 | Source Practice | Rapid Fire, Recall Sprint, Word Builder | Danh sách V6: Vocabulary Matching, Kana/Kanji/Hán Việt Assembly, Speed Matching, Recall Challenge | Recall Sprint = Recall Challenge? Rapid Fire, Word Builder giữ hay bỏ? |
| C-09 | Source Learn page | "How a session works": Discover / Recognize / Build / Recall (4 bước) | 5 Stage | Cập nhật copy UI |
| C-10 | Source session complete | "They'll show up in tomorrow's review" | Card eligibility PENDING | OD-06 |
| C-11 | Source Kanji flow | Kanji độc lập: Introduction, Reading (Hán Việt) recognition, Meaning recognition, Component assembly, Recall Hán Việt | Skill/Stage Kanji độc lập PENDING | Có dùng flow v0 làm điểm xuất phát? |
| C-12 | PLAN-01 §6 | Out of scope: "Memorize toàn bộ On/Kun" | Kanji chứa readings | Không mâu thuẫn trực tiếp; phạm vi readings PENDING |
| C-13 | Source `VocabItem` | `word` bắt buộc, không mô hình từ chỉ có Kana | Từ chỉ có Kana bỏ qua Stage 3–4 | Data model |
| C-14 | Tên dự án | `package.json` "my-project", title "Nihongo", thư mục `nihongo-app-design` | "Projap" | Thống nhất tên? |
| C-15 | ARCH-03 §10.3, UX-01 §7.1 (V5) | "Vocabulary là đơn vị chính"; mode Kanji riêng bị coi là mâu thuẫn, D-10 hỏi giữ/ẩn/hoãn | V6 CONFIRMED có module Kanji độc lập (flow PENDING) | D-10 nên đóng thành "giữ"; chỉ còn mở phần flow (OD-05) và thời điểm (P0/P1) |
| C-16 | UX-01 UXI-03, UXI-04; PLAN-01 | Chữ "Lesson" và "Lesson 4 — School life" bị coi là trái nguyên tắc "không theo bài học cố định" | V6 dùng **Daily Lessons**; Learning Path chủ đề đang cân nhắc | Xác nhận: "Lesson" = phiên động ~5 phút, không phải chuỗi bài cố định. UXI-03/04 cần diễn giải lại |
| C-17 | ARCH-03, UX-01 | Tên "Learn Today" + Daily Session Planner, tồn tại song song với Learn | V6: "Daily Lessons" là module A | Learn Today = Daily Lessons? Có còn trang Learn riêng (học tự do từ Library) không? |
| C-18 | ARCH-03 §6.1, UX-01 FG-07 (V5) | Không tách Hán Việt từng chữ; Stage 3 không giới thiệu từng chữ Kanji với On/Kun | V6 Stage 3: Kanji + Hán Việt toàn từ (khớp). Nhưng module Kanji độc lập học từng chữ | Stage 3 có hiển thị từng chữ (学 HỌC, 校 HIỆU) làm ngữ cảnh không, hay chỉ cả từ? |
| C-19 | ARCH-03 §10.1 | Task "SPEC-01 Learning Flow V5 spec" vào `docs/specs/` | PROJECT_SPEC §5 đã mô tả V6 | SPEC-01 còn cần file riêng hay PROJECT_SPEC thay thế? |
| C-20 | ARCH-03 §7.3 | "Đạt Stage 5 → eligible for FSRS" | Card eligibility chưa chốt | OD-06 |
| C-21 | UX-01 FG-06 | Free Recall Kana "không nhận romaji" (theo V5) | V6 chỉ nói Romaji không phải skill | OD-12 |

**V7 giải quyết:** C-02, C-16, C-17 (Bài học hôm nay theo lộ trình cố định, chia phiên ~5 phút; không có "Learn" tự do riêng) · C-05 (StageTrack chỉ hiển thị) · C-06 (V7 bỏ gõ nghĩa tiếng Việt) · C-07, C-21 (`gakkou`, gõ Romaji → Kana) · C-08 (MVP chỉ Speed Matching) · C-10, C-20 (card tạo theo stage — E2) · C-15 (module Kanji: sau MVP).

---

## 13. MVP Scope — CONFIRMED (V7)

Bản đầy đủ kèm acceptance criteria chi tiết: `docs/mvp-scope.md` (PLAN-02, v2).

### 13.1 P0 — bắt buộc cho MVP

| ID | Hạng mục | Nhãn |
| --- | --- | --- |
| P0-01 | Giữ và nối UI v0 (shell, theme, components) với dữ liệu thật; giữ copy tiếng Anh | CONFIRMED |
| P0-02 | Supabase Auth với **username + mật khẩu**, **nhiều người học**, RLS theo `user_id`, sync desktop/mobile | CONFIRMED (V7) |
| P0-03 | Schema + **seed server-side** (`pnpm seed`, idempotent, ID ổn định) cho Vocabulary/Kanji N5 + quan hệ | CONFIRMED (V7) |
| P0-04 | **Learn** và **Review** tách riêng, mỗi khu có lịch, bộ đếm và phiên ~5 phút riêng; từ mới theo lộ trình cố định, chặn bằng hai ngưỡng; học thêm (mượn quota) | CONFIRMED (V8) |
| P0-05 | 5 Stage, 4 Skill, **lịch FSRS riêng cho Stage** (tối đa 2 ngày), **điểm stage** (mốc mở stage sau và hoàn tất riêng từng stage, yêu cầu bắt buộc, giãn cách ≥4 câu, ≤3 điểm/stage/ngày), attempt log | CONFIRMED (V8) |
| P0-06 | Refresh/đổi thiết bị không mất kết quả (session mới từ state) | CONFIRMED (V7) |
| P0-07 | FSRS (`ts-fsrs`): card tạo khi Stage hoàn tất, 5 loại card, bài tập máy chấm → rating, điểm card, bỏ card giàn giáo, server-authoritative, idempotent | CONFIRMED (V8) |
| P0-08 | Dashboard từ dữ liệu thật, có lối vào và bộ đếm riêng cho Learn, Review, Kanji | CONFIRMED (V8) |
| P0-09 | Settings theo user, người học tự chỉnh khối lượng (§18.5) | CONFIRMED (V8) |
| P0-10 | Library: danh sách theo lộ trình, tìm kiếm, tiến độ từng từ, loại/khôi phục từ | CONFIRMED (V7) |
| P0-11 | Practice: Speed Matching (Luyện tập + vòng boss), practice log, cộng điểm card | CONFIRMED (V7) |
| P0-12 | Trải nghiệm: đổi dạng câu liên tục, câu nghe (Web Speech), lật thẻ/lên stage, emoji, gõ Romaji → Kana (`wanakana`) | CONFIRMED (V7) |
| P0-13 | Quality baseline: typecheck không bỏ qua, unit test domain logic, CI, không commit secret; deploy Vercel + Supabase prod | CONFIRMED (V7) |
| P0-14 | **Khu Kanji**: 823 chữ trong tab Learn, giới thiệu → học 12 câu trong 4 buổi → ôn FSRS dài hạn, quota riêng (§18.6) | CONFIRMED (2026-11-07) |

### 13.2 P1 / sau MVP

| ID | Hạng mục |
| --- | --- |
| P1-02 | Mini-game khác (Vocabulary Matching, Assembly games, Recall Challenge, Rapid Fire) |
| P1-03 | Backup/export dữ liệu người học |
| P1-04 | Chia vòng 10 câu, hiệu ứng/rung khi đúng, bản đồ lộ trình, ảnh minh họa thật, streak, achievements |
| P1-05 | Audio tạo sẵn bằng cloud TTS thay Web Speech |
| P1-06 | Progress charts nâng cao |

### 13.3 Out of Scope (MVP)

N4–N1; Grammar, Listening hiểu, Speaking; nhận dạng nét viết tay; gõ Kanji bằng IME; **người học import dữ liệu**; UI admin sửa nội dung; teacher/student; social/leaderboard; AI tutor; offline-first/PWA; native app; Light theme/redesign; microservices; lối "Học từ này" ngoài lộ trình; gõ nghĩa tiếng Việt.

### 13.4 Acceptance Criteria (MVP)

**Tài khoản**

- [ ] Hai tài khoản (username khác nhau) đăng nhập được; không đọc/ghi được dữ liệu của nhau.
- [ ] Người chưa đăng nhập không đọc/ghi learner data; client không ghi được bảng nội dung.
- [ ] Không có secret (service role key) trong Git hoặc client bundle.

**Nội dung**

- [ ] `pnpm seed` chạy 2 lần không tăng số record; sửa một nghĩa trong file seed rồi chạy lại thì DB cập nhật, tiến độ người học còn nguyên.

**Bài học hôm nay**

- [ ] Nội dung ngày đúng thứ tự: due (≤ trần) → từ dở → từ mới; từ mới bị chặn khi due đầu ngày ≥ ngưỡng.
- [ ] Bài học chia thành các phiên ~5 phút; nghỉ giữa phiên không mất tiến độ trong ngày.
- [ ] Không có 2 câu liền nhau cùng dạng; cùng một từ cách ≥ 4 câu.
- [ ] "Học thêm" trừ đúng vào quota ngày mai, tối đa 1 ngày.

**Stage & điểm**

- [ ] `学校` đi 1 → 2 → 3 → 4 → 5, tạo đúng 5 loại card ở đúng stage; `テレビ` đi 1 → 2 → 5, chỉ có card nghĩa–hira và giữ nó.
- [ ] Đúng liên tiếp nhiều câu cùng một từ trong vài phút chỉ được cộng 1 điểm; một stage không được quá 3 điểm/ngày.
- [ ] Không qua stage khi còn yêu cầu bắt buộc chưa có điểm.
- [ ] Sai trừ điểm stage nhưng không làm lùi stage.

**FSRS & Practice**

- [ ] Rating suy ra đúng từ kết quả chấm (sai/hint/đúng/Easy); bài trắc nghiệm không bao giờ ra Easy.
- [ ] Submit trùng không áp dụng hai lần; review log được append.
- [ ] Card giàn giáo bị bỏ đúng ở 30/40 điểm card.
- [ ] Practice và vòng boss không thay đổi `due` của card nào nhưng cộng điểm card.

**UI / Quality**

- [ ] Học trên PC, mở điện thoại thấy đúng tiến độ.
- [ ] Không overflow ngang ở 320–390 px; gõ Romaji ra Kana/Katakana trên bàn phím điện thoại.
- [ ] Nút loa đọc được hoặc tự ẩn khi thiết bị không có giọng Nhật.
- [ ] Không màn hình production nào import `lib/mock-data.ts`; typecheck và build pass khi tắt `ignoreBuildErrors`; CI xanh.

---

## 14. Open Decisions

> ✅ = đã chốt ở V7 (2026-10-31). Các dòng không có ✅ vẫn mở.

| ID | Quyết định | Phương án / câu hỏi | Ảnh hưởng | Cần trước |
| --- | --- | --- | --- | --- |
| **OD-01** ✅ | Learning Path hay Fully Dynamic Lessons — **V7: lộ trình từ mới cố định + nội dung ngày động (§6.1)** | (a) Path theo chủ đề cố định; (b) hoàn toàn động theo tiến độ; (c) lai: path chọn tập từ, queue động bên trong | Planner, content schema (topic/tag), Dashboard | SPEC-02 (trước DB-01: có bảng topic không) |
| **OD-02** ✅ | FSRS Card Taxonomy — **V7: 5 loại card (§7.4)** | 1 card tổng hợp / 2 card (Meaning, Reading) / 4 card theo Skill; card Kana-only; card Kanji độc lập | `review_cards`, số review/ngày | SPEC-03, DB-01 |
| **OD-03** ✅ | Learning Queue Algorithm — **V7 một phần: luật trộn hàng đợi (§6.1); trọng số skill yếu còn mở** | Cách chọn câu tiếp theo, trọng số skill yếu, độ dài khoảng xen kẽ, số lần lặp tối đa | Learning engine | SPEC-02 |
| **OD-04** ✅ | Định nghĩa "độc lập" và "khoảng cách" — **V7: ≥4 câu từ khác, ≤3 điểm/stage/ngày (§5.4)** | Số câu xen giữa tối thiểu; có tính theo thời gian/phiên khác không | Checkpoint evaluation | SPEC-01 |
| **OD-05** ✅ | Independent Kanji Learning Flow — **V8: xem thẻ rồi vào một lịch FSRS, không Stage, không điểm (§18.6)** | Skill taxonomy, Stage, checkpoint cho Kanji; dùng flow v0 làm cơ sở? Quan hệ với tiến độ Kanji trong Vocabulary | Kanji module, schema | SPEC-04 |
| **OD-06** ✅ | Card eligibility — **V7: E2 — tạo card theo stage (§7.3)** | E1 sau Stage 5 / E2 theo skill checkpoint / E3 tạo sớm, active sau | Nối Daily Lessons → Review | SPEC-03 |
| **OD-07** ✅ | Session persistence — **V7: B — session mới từ state (§6.4)** | Resume chính xác (lưu queue) vs session mới từ state | `learning_sessions`, UX | SPEC-02, DB-01 |
| **OD-08** ✅ | Daily Session Planner — **V7: 20 từ / 120 review / ngưỡng 80, chế độ xen kẽ (§3.10)** | Số từ mới/phiên, tỷ lệ mới/cũ, giới hạn/ngày, tách Vocab/Kanji | Settings, Dashboard | SPEC-02 |
| **OD-09** | Database schema chi tiết | ERD, kiểu dữ liệu, index, RLS, content dùng chung hay theo user | Toàn bộ backend | Trước migration |
| **OD-10** | Skill strength | **Đã chốt 2026-11-07: không làm từ yếu.** Người học tự quyết bằng dấu sao và học lại (§18.3c) | — | — |
| **OD-11** ✅ | Từ Katakana và okurigana — **V7: Katakana giữ Katakana; okurigana ghép phần Kanji (§5.6)** | S2 với Katakana; Kanji Assembly/Hán Việt cho từ như 休む | Content model, exercises | SPEC-01, DATA-01 |
| **OD-12** ✅ | Romaji — **V7: `gakkou`, chỉ Stage 1–2; gõ Romaji → Kana bằng `wanakana` (§5.1)** | Chuẩn `gakkō` vs `gakkou`; Free Recall Kana có chấp nhận Romaji; ẩn/hiện Romaji | Content, answer matching | SPEC-01 |
| **OD-13** ✅ | Kanji Recall trong Stage 5 (không IME) — **V7: ghép không gợi ý + chọn 1/6 (§5.3)** | Assembly không gợi ý? Chọn từ nhiều distractor hơn? Tự đánh giá? | Exercise design | SPEC-01 |
| **OD-14** ✅ | Đáp án Free Recall Meaning/Hán Việt — **V7: không gõ nghĩa tiếng Việt; nghĩa chỉ chọn/ghép (§5.3)** | Đồng nghĩa, chấp nhận gần đúng, nhiều nghĩa | Answer matching | SPEC-01 |
| **OD-15** ✅ | Practice trong P0 hay P1 — **V7: Speed Matching vào P0 (§8.1)** | Có cần ít nhất một game có log trong MVP | Roadmap | Phase plan |
| **OD-16** | Kỹ thuật: duyệt ADR-003…007 của ARCH-03; atomic review (D-04: Postgres RPC hay transaction server) | ADR-005 đề xuất Server Actions cho mutation UI, Route Handlers cho file/auth callback | Kiến trúc | AUTH-01, REVIEW-01 |
| **OD-17** ✅ | Kỹ thuật: FSRS library & parameters — **V7: `ts-fsrs`, tham số mặc định (§7.5)** | `ts-fsrs`? version, desired retention, optimize | Review | SPEC-03 |
| **OD-18** ✅ | Kỹ thuật: Auth UX & one-account — **V7: username + mật khẩu, nhiều người học (§9.3)** | Email/password, magic link, OAuth; tắt signup/allowlist | Auth | AUTH-01 |
| **OD-19** ✅ | Kỹ thuật: Time policy — **V7: UTC+7, lưu UTC (§6.1)** | Timezone nghiệp vụ (UTC+7?), ranh giới "ngày học" | Due, streak, quota | SPEC-03 |
| **OD-20** ✅ | Kỹ thuật: Deployment & environments — **V7: Vercel + Supabase Cloud, dev/prod tách (§9.1)** | Vercel + Supabase Cloud? Region; local/preview/prod | Hạ tầng | Release |
| **OD-21** | Kỹ thuật: Test stack | Vitest/Jest, E2E (Playwright?) | Quality | QA-01 |
| **OD-22** ✅ | Import/Backup policy — **V7: không import/backup; seed upsert theo ID ổn định (§3.9)** | Duplicate identity, conflict, restore replace/merge, mã hóa backup | Import/Export | DATA-01, BACKUP-01 |
| **OD-23** ✅ | Learn Today vs Learn (C-17) — **V7: chỉ Bài học hôm nay theo lộ trình; không có học tự do riêng (§3.7)** | Daily Lessons có thay toàn bộ Learn không; giữ lối "học tự do" (Library → "Học từ này", UXI-10)? | Navigation, routes | LEARN-01 |
| **OD-24** | Mức server grading (ARCH-03 D-07) | Gửi đáp án xuống client để feedback tức thì hay chấm hoàn toàn trên server | Latency, DTO | LEARN-01 |
| **OD-25** | Giữ hay bỏ `@vercel/analytics` (D-09) | Quyền riêng tư dữ liệu học | Hosting | Release |
| **OD-26** ✅ | Ngôn ngữ giao diện (D-13, UXI-17) — **V7: giữ tiếng Anh (§11.5)** | Copy tiếng Anh hay tiếng Việt; `lang` | Toàn bộ copy UI | LEARN-01 |
| **OD-27** ✅ | Thời điểm module Kanji độc lập (C-15) — **V8: trong MVP (§18.6), thay quyết định sau MVP của V7** | P0 hay P1 | Roadmap | SPEC-04 |

**Ánh xạ với `docs/architecture.md` §10.2:** D-01 → OD-20 · D-02 → OD-18 · D-03 → OD-17 · D-04 → OD-16 (atomic review) · D-05 → OD-19 · D-06 → OD-07 · D-07 → OD-24 · D-08 → OD-20 · D-09 → OD-25 · D-10 → OD-05/OD-27 (phần "giữ module" đã CONFIRMED bởi V6) · D-11 → OD-03 · D-12 → OD-02 · D-13 → OD-26.

---

## 15. Development Roadmap

> **V7:** roadmap dưới đây là lịch sử V6. Kế hoạch hiện hành là tab "Tasks v2" của Google Sheet kế hoạch dự án (release mục tiêu 30/11/2026).
>
> Task ID **dùng lại bộ mã đã đề xuất trong ARCH-03 §10.1** để tránh hai hệ thống tên. Thứ tự dưới đây đã điều chỉnh theo V6 và vẫn là **PROPOSED**. Mỗi task: inspect → plan → **chờ duyệt** → implement.

### 15.1 Các giai đoạn

| Phase | Task | Mục tiêu | Ghi chú V6 |
| --- | --- | --- | --- |
| 0 — Docs | **GIT-03** | Commit `docs/` (5 file) + tạo `CLAUDE.md` trên branch docs, PR, review, merge | Cập nhật header "Draft" của ARCH-03/UX-01 |
| 1 — Quyết định học tập | **SPEC-01** Learning Flow V6 | Chốt các điểm còn mở của §5: OD-04, OD-11, OD-12, OD-13, OD-14; quyết định SPEC-01 là file riêng hay chính §5 (C-19) | |
| | **SPEC-02** Learning Queue + Daily Session Planner | OD-03, OD-07, OD-08, OD-10, OD-01 | Gộp planner vào đây vì Daily Lessons là module chính trong V6 |
| | **SPEC-03** FSRS Card Taxonomy | OD-02, OD-06, OD-17, OD-19 | |
| | **SPEC-04** Kanji độc lập *(mới)* | OD-05, OD-27 | Có thể sau MVP nếu OD-27 = P1 |
| 2 — Quality | **QA-01** | Scripts `typecheck`/`lint`/`test`, kế hoạch bỏ `ignoreBuildErrors`, chọn test stack (OD-21) | Làm song song Phase 1 |
| 3 — Database | **DB-01** | ERD + migration + RLS + test RLS, dựa trên §10 | Cần SPEC-01…03 |
| 4 — Hạ tầng | **AUTH-01** | `@supabase/ssr`, `proxy.ts`, login, DAL `getCurrentUser`, `.env.example` | OD-18, OD-16 |
| 5 — Content | **DATA-01** | Seed N5 nhỏ (gồm từ Kana-only để test nhánh Stage 1→2→5), schema import | |
| 6 — Engine thuần | *(trong LEARN-01 hoặc tách)* | Checkpoint evaluator, queue, grading — unit test với `学校`, `これ` | Có thể làm trước DB-01 |
| 7 — Daily Lessons | **LEARN-01** | Vertical slice: phiên ~5 phút, attempt lưu server, checkpoint, khóa StageTrack (UXI-01), resume | |
| | **TODAY-01** | Màn Daily Lessons/Learn Today, "học thêm phiên", summary thật | Có thể gộp vào LEARN-01 tùy OD-23 |
| 8 — Review | **REVIEW-01** | FSRS adapter, card generation, due queue, transaction, idempotency, empty state | |
| 9 — Dashboard | **DASH-01**, **SETTINGS-01** | Số liệu thật, empty state; settings persist | |
| 10 — Data portability | **BACKUP-01**, import (trong DATA-01 hoặc tách) | Backup/restore versioned, atomic; import CSV/JSON có preview | |
| 11 — Library & Practice | **LIB-01**, **PRACTICE-01** | Chi tiết từ, "Học từ này"; practice logs + mini-games V6 | |
| 12 — Kanji | **KANJI-01** *(mới)* | Module Kanji độc lập theo SPEC-04 | |
| 13 — Release | **QA-02** *(mới)* | Runtime QA 320/390/1440 px, E2E critical flow, deploy (OD-20) | |

### 15.2 Dependency giữa các task

```mermaid
flowchart TD
    GIT03[GIT-03 Commit docs + CLAUDE.md]
    SPEC01[SPEC-01 Learning Flow V6] --> SPEC02[SPEC-02 Queue + Planner]
    SPEC01 --> SPEC03[SPEC-03 FSRS Card Taxonomy]
    SPEC01 --> SPEC04[SPEC-04 Kanji flow]
    SPEC02 --> DB01[DB-01 Schema + RLS]
    SPEC03 --> DB01
    QA01[QA-01 Quality baseline] --> LEARN01
    DB01 --> AUTH01[AUTH-01 Supabase Auth]
    DB01 --> DATA01[DATA-01 Seed + import schema]
    AUTH01 --> LEARN01[LEARN-01 Daily Lessons slice]
    DATA01 --> LEARN01
    SPEC02 --> LEARN01
    LEARN01 --> TODAY01[TODAY-01 Daily Lessons screen]
    LEARN01 --> REVIEW01[REVIEW-01 FSRS Review]
    SPEC03 --> REVIEW01
    LEARN01 --> DASH01[DASH-01 Dashboard]
    REVIEW01 --> DASH01
    AUTH01 --> SET01[SETTINGS-01]
    DB01 --> BK01[BACKUP-01]
    LEARN01 --> LIB01[LIB-01]
    LEARN01 --> PR01[PRACTICE-01]
    SPEC04 --> KJ01[KANJI-01]
    DB01 --> KJ01
    DASH01 --> QA02[QA-02 Release]
    BK01 --> QA02
```

Engine thuần (checkpoint/queue/grading) không phụ thuộc database, có thể code + test ngay sau SPEC-01/02.

### 15.3 Next Recommended Actions

1. **Review PROJECT_SPEC** và trả lời các mâu thuẫn §12.6 — ưu tiên C-15, C-16, C-17, C-19 vì chúng quyết định cách đặt tên và cấu trúc module.
2. **GIT-03:** commit năm tài liệu `docs/` lên branch docs và thêm `CLAUDE.md` trỏ tới PROJECT_SPEC (cần chủ dự án duyệt).
3. **SPEC-03 + SPEC-02 (một phần):** chốt OD-02 (Card Taxonomy), OD-06 (eligibility), OD-07 (session persistence) — đầu vào bắt buộc của DB-01.
4. **SPEC-01:** chốt OD-11/OD-12 (Katakana, okurigana, Romaji) để seed data không phải sửa lại.
5. **Duyệt ADR-003…007** trong ARCH-03 (OD-16), chọn phương thức đăng nhập (OD-18) và time policy (OD-19).
6. Song song: **QA-01** và engine thuần với unit test cho `学校` và `これ`.

---

## 16. Glossary

| Thuật ngữ | Định nghĩa trong Projap |
| --- | --- |
| **Bài học hôm nay** | (V7) Toàn bộ việc học trong ngày: review đến hạn + từ đang dở + từ mới; gồm một hoặc nhiều Lesson; phải hoàn thành trong ngày. |
| **Lesson** | Một phiên ~5 phút trong Bài học hôm nay, trộn câu review và câu học, nhiều từ và skill. Hoàn thành Lesson không bắt buộc từ nào lên Stage. |
| **Stage** | Một trong 5 bước tiến trình của **một Vocabulary**: 1 Introduction, 2 Kana Learning, 3 Kanji & Hán Việt Introduction, 4 Mixed Learning, 5 Retrieval Check. |
| **Skill** | Năng lực ghi nhớ của một từ: S1 Meaning, S2 Kana, S3 Kanji, S4 Hán Việt (toàn từ). Romaji không phải Skill. |
| **Exercise Type** | Dạng câu hỏi: Recognition (chọn), Assembly (ghép), Flashcard Active Recall, Free Recall (gõ), Introduction. |
| **Checkpoint** | Điều kiện để hoàn thành một Stage; V7: đạt 5 điểm stage và đủ yêu cầu bắt buộc. Khi đạt thì được giữ, không mất khi sai sau đó. |
| **Điểm stage / điểm card** | (V7) Điểm tích lũy: đúng +1, hint 0, sai −1 (review FSRS Easy +2). Điểm stage để qua Stage; điểm card để bỏ card giàn giáo. |
| **Card giàn giáo** | (V7) Card hỗ trợ giai đoạn đầu (nghĩa–hira, hira–Hán Việt), bị bỏ khi đạt 30/40 điểm card; từ chỉ có Kana giữ card nghĩa–hira. |
| **Lộ trình** | (V7) Thứ tự cố định của từ mới (`sort_order`); người học có thể loại từ khỏi lộ trình của mình. |
| **Ngưỡng due** | (V7) Số card due đầu ngày mà từ đó trở lên thì hôm ấy không mở từ mới (mặc định 80). |
| **Attempt** | Một lần trả lời một câu trong Daily Lesson, kèm đúng/sai, hint, xem đáp án; append-only. |
| **Independent correct** | Attempt đúng, không hint, không xem đáp án, cách ≥ 4 câu từ khác — loại duy nhất được +1 điểm stage. |
| **Learning Queue** | Bộ máy chọn và sắp xếp câu hỏi trong Lesson: trộn từ/skill/exercise, lặp skill chưa đạt sau khi xen kẽ. |
| **Daily Session Planner** | Phần dựng Bài học hôm nay và chia thành các Lesson (§6.1). |
| **Review Card** | Đơn vị FSRS lên lịch, gắn với một Vocabulary/Kanji và một mục tiêu ghi nhớ. |
| **Official Review** | Phần review trong Bài học hôm nay (bài tập máy chấm); nguồn duy nhất cập nhật FSRS state. |
| **FSRS** | Free Spaced Repetition Scheduler — thuật toán lên lịch ôn dựa trên stability/difficulty, nhận rating Again/Hard/Good/Easy. |
| **Practice** | Luyện tập tự do/mini-game (và vòng boss trong bài học); lưu practice log; không đổi lịch FSRS nhưng cộng điểm card. |
| **Progress** | Tổng hợp trạng thái học: Stage, checkpoint, skill strength, số card, lịch sử — luôn truy vết được về attempt/review log. |
| **Skill strength** | Mức mạnh hiện tại của một skill, biến động theo kết quả gần đây; khác với checkpoint. |
| **Initial learning complete** | Từ đã đạt checkpoint Stage 5. Không đồng nghĩa với Mastery. |
| **Mastery** | Ghi nhớ dài hạn ổn định, được phản ánh qua FSRS (vd. stability cao) chứ không qua một phiên học. Định nghĩa định lượng: PENDING. |
| **Hán Việt** | Âm đọc Hán Việt; trong Vocabulary là của **toàn bộ từ** (学校 → HỌC HIỆU). |
| **CONFIRMED / PROPOSED / PENDING / IMPLEMENTED** | Nhãn trạng thái — xem đầu tài liệu. |

---

## 17. Thay đổi V6 → V7 (2026-10-31)

| Chủ đề | V6 (2026-10-16) | V7 (2026-10-31) |
| --- | --- | --- |
| Người dùng | Một người học | Nhiều người học, đăng nhập username + mật khẩu |
| Nội dung | Import CSV/JSON; backup/restore | Chỉ server seed (`pnpm seed`), idempotent theo ID ổn định; không import; backup sau MVP |
| Module | Ba module độc lập; không bắt buộc review | "Bài học hôm nay" gộp review (bắt buộc) + học; Practice riêng |
| Lộ trình | Động / Learning Path đang cân nhắc | Lộ trình từ mới cố định; nội dung ngày động; loại/khôi phục từ |
| Phiên | ~5 phút, học thêm tuỳ ý | Các phiên ~5 phút, phải xong trong ngày; học thêm mượn quota ngày mai |
| Giới hạn | PENDING | 20 từ mới, 120 review, ngưỡng due 80, chế độ xen kẽ — chỉnh trong Settings |
| Checkpoint | Đếm lượt đúng theo dạng | 5 điểm stage, yêu cầu bắt buộc, ≥4 câu giãn cách, ≤3 điểm/stage/ngày |
| Dạng bài | Có gõ nghĩa tiếng Việt | Bỏ gõ nghĩa; thêm ghép nghĩa, chọn 1/6, câu nghe; Kanji Stage 5 ghép + chọn |
| Card FSRS | Taxonomy và eligibility PENDING | 5 loại card, tạo theo stage (E2); card giàn giáo bỏ ở 30/40 điểm |
| Review | Tự lật thẻ, tự chọn rating | Bài tập máy chấm → rating; Easy chỉ cho bài gõ/ghép |
| Practice | P1; không ảnh hưởng gì ngoài log | Speed Matching vào P0 (+ vòng boss); cộng điểm card |
| Kỹ thuật | Library FSRS, auth, deploy PENDING | `ts-fsrs`, username + mật khẩu, `wanakana`, Web Speech, Vercel + Supabase dev/prod, CI |
| Kanji độc lập | Có trong MVP, flow PENDING | Sau MVP |
| Ngôn ngữ UI | PENDING | Giữ tiếng Anh |

---

## 18. Design V8 (2026-11-05) — CONFIRMED

Chủ dự án chốt ngày 2026-11-05. Các con số về thời gian là ước tính, chưa đo trên người học thật.

### 18.1 Ba khu học tách riêng

| Khu | Dạy gì | Lịch | Event |
| --- | --- | --- | --- |
| **Learn** | Từ vựng theo Stage 1–5. Đây là phần học chính, không chỉ là phần giới thiệu. | FSRS riêng cho Stage, tối đa 2 ngày | `exercise_logs` |
| **Review** | Card từ vựng đã tạo | FSRS cho Card, không giới hạn khoảng cách | `review_logs` |
| **Kanji** | Từng chữ như 学, 校. Gộp học và ôn vào một luồng. | Một lịch FSRS cho mỗi chữ | Log riêng của Kanji |
| **Practice** | Speed Matching | Không đổi lịch nào; chỉ cộng điểm card | `practice_attempts` |

- Stage 3–4 của từ vựng vẫn ở Learn: phần này học cách viết và âm Hán Việt của **từ** (学校, HỌC HIỆU), khác với khu Kanji học **chữ**.
- Bỏ luồng gộp "Bài học hôm nay" và cài đặt xen kẽ/review trước.
- Làm khu nào trước cũng được; không bắt buộc xong Review mới vào Learn.
- Câu chưa làm chuyển sang hôm sau, không có phạt. Bỏ yêu cầu "phải hoàn thành hết trong ngày".
- Vòng boss Speed Matching nằm trong Learn: khoảng mỗi 25 câu, khi phiên có ít nhất 6 từ.

### 18.2 Lịch của Stage

- Đơn vị lịch: **mỗi từ × mỗi Stage tính điểm** (2, 4, 5). Từ có Kanji có tối đa 3 lịch; từ chỉ có Kana có 2.
- Thuật toán: `ts-fsrs` với **khoảng cách tối đa 2 ngày**. Lý do: ở tham số mặc định, trả lời đúng mọi câu phải đến khoảng ngày 59 mới đạt 5 điểm và hơn 35 năm mới đạt 10 điểm, vì khoảng cách giãn quá nhanh. `ts-fsrs` 6.0.0 không áp giới hạn này ở bước chuyển Learning sang Review khi trả lời muộn, nên bộ tính lịch tự chặn.
- Rating: sai = Again, gợi ý = Hard, đúng = Good. **Không có Easy.**
- Các dạng bài trong một stage xoay vòng, ưu tiên dạng bắt buộc chưa có điểm.
- Luật giãn cách ≥ 4 câu chỉ tính trong khu Learn. Câu Review không còn tính vào khoảng cách này.

### 18.3 Điểm và mốc của Stage

Mỗi stage có mốc riêng:

| Stage | Mở stage sau | Hoàn tất, tạo card | Điều kiện thêm |
| --- | --- | --- | --- |
| Stage 2 | 6 điểm | 10 điểm | Đủ 3 dạng bắt buộc để mở stage sau |
| Stage 4 | 10 điểm | 15 điểm | Đủ 6 dạng bắt buộc để mở stage sau |
| Stage 5, từ có Kanji | Không có | 10 điểm | Đủ 4 kỹ năng |
| Stage 5, từ chỉ có Kana | Không có | 10 điểm | Đủ 2 kỹ năng |

Hoàn tất cần thêm **3 câu gần nhất của stage đúng liên tiếp** (§18.3b).

- Sau khi mở stage sau, stage hiện tại **vẫn tiếp tục** đến khi hoàn tất. Hoàn tất thì dừng lịch và bài tập của stage đó, tạo card của stage.
- Từ hoàn thành vòng học ban đầu khi mọi stage tính điểm của nó đều hoàn tất.
- Điểm (V4, 2026-11-06): đúng +1, gợi ý 0, sai **−2**; tối đa +3 điểm mỗi stage mỗi ngày; điểm có thể âm.
- Sai sau khi đã mở stage sau: trừ điểm, nhưng không đóng stage đã mở.
- Stage 1 và Stage 3 chỉ có xem. Xem xong thẻ Hán Việt ở Stage 3 thì tạo card kana–Hán Việt như V7.
- Ước tính nếu đúng mọi câu: từ có Kanji cần tối thiểu 28 câu, có card chấm điểm đầu tiên khoảng ngày 12, hoàn thành khoảng ngày 30; từ chỉ có Kana cần tối thiểu 16 câu, hoàn thành khoảng ngày 18.

### 18.3b Lộ trình theo bước — CONFIRMED (2026-11-06)

Thay cách chọn dạng bài ngẫu nhiên, để mỗi stage đi từ dễ tới khó. Sai làm tụt dưới mốc thì quay lại bước trước. Không thêm số stage mới.

| Chặng | Điểm | Nội dung |
| --- | --- | --- |
| Stage 2 | 0–3 | Trắc nghiệm Kana ↔ nghĩa |
| Stage 2 | Từ 4 | Ghép Kana; đủ dạng bắt buộc thì khoảng 1/5 là trắc nghiệm |
| Stage 3 | Chỉ xem | Thẻ Hán Việt: Kana, nghĩa, Hán Việt. **Chưa hiện Kanji** |
| Stage 4, bước 1 | 0–2 | Trắc nghiệm Hán Việt (đề là Kana và nghĩa) |
| Thẻ Giới thiệu Hán tự | Đạt 3 | Ở trang Stage 3. Cả từ, rồi mỗi chữ một màn: mặt chữ, Hán Việt, nghĩa. Không có On/Kun. Từ tạm dừng ở Stage 4 tới khi xem xong |
| Stage 4, bước 2 | 3–6 | Ghép Hán Việt; chọn nghĩa của chữ Kanji; chọn Kanji từ Hán Việt và ngược lại |
| Stage 4, bước 3 | Từ 7 | Ghép Kanji, ghép Hán Việt; đủ dạng bắt buộc thì khoảng 1/5 là trắc nghiệm, trong đó một nửa là câu nghe chọn Kanji (không bắt buộc; máy không có giọng Nhật thì đổi sang chọn Kanji từ Hán Việt) |
| Stage 5 | 0–10 | Như §18.3a, mở khi Stage 4 đạt 10 điểm và đủ 6 dạng |

- **Hoàn tất stage** cần đủ điểm, đủ yêu cầu bắt buộc và 3 câu gần nhất đúng liên tiếp. Câu đúng nhưng không được cộng điểm vẫn nối chuỗi; câu sai hoặc gợi ý làm mất chuỗi. Mốc mở stage sau không cần chuỗi.
- **Hỏi lại câu sai ở cuối lượt**, sau vòng ghép nếu có, mỗi câu một lần. Phần này chỉ để luyện: không ghi nhật ký, không đổi điểm và lịch, không tính vào tỷ lệ đúng/sai của lượt.
- **Sai 3 câu liên tiếp** ở một stage: hiện lại thẻ của từ rồi mới sang câu sau, không trừ thêm điểm.
- **Kanji chỉ hiện sau thẻ Giới thiệu Hán tự**, kể cả ở thẻ trả lời sai và vòng ghép. Hán Việt hiện từ thẻ Hán Việt ở Stage 3. Từ đã xem thẻ Stage 3 kiểu cũ được coi là đã xem thẻ Hán tự.
- **Thẻ trả lời sai** hiện cả romaji ở mọi stage, là ngoại lệ của FR-ST-04.
- Ước tính bằng giả lập khi đúng 90%, chỉ tính câu Stage: mỗi từ mất khoảng 67 ngày; 5 từ mới mỗi ngày thì ngày cao nhất khoảng 235 câu, vượt trần 200 câu từ khoảng ngày 69.

### 18.3c Khu Learn gộp — CONFIRMED (2026-11-06)

Thay các trang từng stage bằng một luồng tại `/learn/session`; đường dẫn cũ tự chuyển sang đây.

- **Mỗi phiên:** tối đa 20 câu và 5 thẻ giới thiệu, khoảng 5 phút. Hết phiên có nút Học phiên tiếp hoặc Nghỉ; màn hình hiện "Session 2 of 3". Số phiên = (câu đến hẹn + từ mới còn lại + thẻ chờ xem) ÷ 20, làm tròn lên, có thể đổi trong ngày.
- **Thứ tự:** cụm thẻ giới thiệu (thẻ Hán tự, thẻ Hán Việt, từ mới), rồi câu hỏi của Stage 2, 4, 5 đã trộn, từ vừa giới thiệu đứng trước, cuối cùng là vòng ghép và hỏi lại câu sai.
- **Câu ghép ở Stage 5 và Review không cho biết số ô:** thêm ngẫu nhiên 0–3 mảnh nhiễu, tối đa 18 mảnh. Nút gợi ý (phím H) hiện số ô; đúng sau khi xem gợi ý tính là `hint`: Learn được 0 điểm và mất chuỗi đúng, Review là Hard.
- **Đã biết từ này:** nút trong phiên Learn và Review (phím K, có Undo), và tick nhiều từ trong Library. Từ rời khỏi toàn bộ lộ trình (bảng `learner_vocabulary_exclusions`), Card tạm ngưng, không tính vào chỉ tiêu từ mới trong ngày và tổng lộ trình; khôi phục trong Library, điểm và Card còn nguyên.
- **Vòng boss:** khi phiên đi qua mốc 25, 50, 75… câu trong ngày và có ít nhất 6 từ, cuối phiên có Speed Matching 30 giây ở chế độ Hỗn hợp. Chỉ đổi điểm Card, không đổi lịch và điểm Stage, không tính vào giãn cách. Phiên đã có vòng ghép Stage 5 thì không thêm.
- **Học thêm:** trên trang Learn khi hết việc hôm nay; mượn từ mới của ngày kế tiếp, tối đa số từ của một ngày, không mượn khi từ mới đang bị chặn.
- **Trộn câu:** cùng một từ cách ít nhất 4 câu, không có 2 câu cùng dạng liền nhau; không xếp được thì nới luật cùng dạng trước.
- **Chặn từ mới:** khi Card đến hạn đạt ngưỡng hoặc câu Stage đến hẹn đạt trần. Hai số này (D, S) chụp lần đầu trong ngày học vào `learner_daily_plans`, cố định cả ngày.

- **Thẻ lên stage:** hiện giữa hai câu khi một từ mở stage sau hoặc hoàn tất stage. Câu chọn lưu ở nền nên thẻ có thể hiện chậm một câu.
- **Tổng kết ngày (`/learn/summary`):** số câu, tỷ lệ đúng, tổng điểm và số stage hoàn tất hôm nay, lấy từ log. Log không ghi lúc mở stage nên không đếm việc này.
- **Progress và streak:** số liệu thật từ log. Ngày có ít nhất 1 câu Learn hoặc Review được tính vào streak; hôm nay chưa học chưa làm mất chuỗi. Tỷ lệ nhớ = Card không chọn Again trong 30 ngày. Achievements ẩn tới khi có thiết kế riêng.
- **Practice (GAME-01):** Speed Matching là lưới 4×4 (8 cặp nằm lộn xộn), ghép đúng thì ô biến mất, xóa hết bàn thì hiện bàn mới, 60 giây cho cả lượt, cần ít nhất 8 từ khác nhau. Các trò khác ghi Coming soon.
- **Chọn chế độ khi vào game:** Hỗn hợp (Kana → `vocab.meaning_kana`, Kanji đã giới thiệu → `vocab.meaning_kanji`) hoặc đúng một loại Card; chế độ một loại Card chỉ gồm từ có Card đó còn hoạt động. Hỗn hợp vẫn gồm từ chưa có Card, chơi được nhưng không có điểm.
- **Điểm game:** chỉ đổi điểm Card, không đổi lịch ôn, lịch Stage hay điểm Stage. Đúng +1 (tối đa +3 mỗi Card mỗi ngày); sai −1 cho Card của **cả 2 từ**, mỗi từ bị trừ tối đa 1 lần mỗi bàn. Điểm game có thể đưa Card tới mốc bị bỏ (chủ dự án duyệt 2026-11-07).
- **Thứ tự từ ra bàn (SMART-03):** Card giàn giáo chưa bỏ trước; cùng nhóm thì Card lâu chưa ôn nhất trước, chưa ôn lần nào coi là lâu nhất; Card giữ lâu dài sau đó; Card đã chạm trần hôm nay xuống sau, từ chưa có Card xuống cuối.
- **Kiểm thử tích hợp (INT-01, SYNC-01):** `lib/learning/__tests__/integration.test.ts` đi trọn 学校 và テレビ qua engine; `supabase/tests/gd4_checks.sql` kiểm tra trên database thật rồi hoàn tác: practice không đổi lịch, học lại, dấu sao, tách biệt hai tài khoản.

- **Dấu sao (thay từ yếu, 2026-11-07):** lộ trình phụ song song, lộ trình chính giữ nguyên. Đánh dấu ở Library, trang chi tiết từ và trong phiên học, kể cả từ chưa gặp; phần thêm bắt đầu khi từ đã được giới thiệu. Gồm:
  - **Vòng học thêm:** tối đa 4 câu mỗi từ, dạng bài theo những gì đã giới thiệu; mỗi phiên Learn chèn tối đa 3 câu. Chỉ ghi `practice_attempts` (`star_round`), không đổi điểm và lịch nào, không tính vào giãn cách hay trần câu Stage. Xong vòng thì không lặp lại cho tới khi đánh sao lại.
  - **Card riêng `vocab.star_recall`:** có lịch FSRS và điểm riêng, chỉ gõ và ghép từ trí nhớ, không bị bỏ theo điểm. Xếp sau Card thường trong Review, tính vào trần Review, không tính vào ngưỡng chặn từ mới.
  - **Bỏ sao:** người học tự bỏ. Card riêng tạm dừng và giữ lịch; đánh sao lại thì chạy tiếp và có vòng học thêm mới.
- **Khu Starred words (`/learn/starred`):** lối vào ở trang Learn, liệt kê từ có sao với tiến độ vòng học thêm và Card riêng. Có phiên riêng chỉ gồm câu vòng học thêm; xong vòng thì người học tự bắt đầu vòng mới. Không đổi điểm và lịch nào.
- **Học lại Card:** ở trang chi tiết từ; Card đến hạn ngay, Card đã bỏ cũng được đưa lại. Chỉ đổi `due_at` và `retired_at`, điểm và FSRS khác giữ nguyên. Đây là ngoại lệ có chủ đích của luật "chỉ Official Review đổi FSRS", vì không có lần chấm nào.
- **Học lại Stage:** chỉ cho stage đã hoàn tất (2, 4, 5), có xác nhận. Mở lại stage, điểm còn thiếu 3 so với mốc hoàn tất, câu vào Learn ngay. `current_stage` và Card đã có giữ nguyên; từ đã xong lộ trình trở lại trạng thái đang học cho tới khi hoàn tất lại.

Ngữ pháp và Thể động từ hiện chỉ là **bản xem trước giao diện** (`/grammar`, `/verbs`), dùng nội dung mẫu và không lưu kết quả. Thiết kế thật: §20 và `docs/grammar-rules.md` (2026-11-15).

### 18.3d Từ vựng theo bài giáo trình — CONFIRMED (2026-11-06)

- `vocabularies.lesson` ghi bài của từng từ; `sort_order` đi theo đúng thứ tự trong từng bài, bài 1–48 theo danh sách chủ dự án cung cấp. Bài 49–50 bổ sung ngày 2026-11-15 (gói G0 của Grammar, nguồn và danh sách duyệt ở `docs/vocab-49-50-review.md`).
- Bài 1–25 là N5 (982 từ), bài 26–50 là N4 (965 từ); trang Learn và Library tách tiến độ và bộ lọc theo cấp.
- **N3 (2026-11-30):** bài 51–56 theo Soumatome 語彙 (mỗi tuần một bài, 894 từ đơn và từ lõi tách từ cụm), bài 57–63 theo Mimikara Oboeru N3 (436 từ chưa có ở N5/N4/Soumatome), `jlpt_level` 3, mã `n3-xxxx`. Chi tiết và danh sách chờ duyệt: `docs/vocab-n3-review.md`. Cách chia bài 57–63 (theo khối từ loại) là PROPOSED.
- Bài 1–25 là `jlpt_level` 5, bài 26–50 là 4. Từ không có trong danh sách vẫn giữ, đứng sau từ đứng trước nó trong thứ tự cũ.
- Người học vẫn tự chọn số từ mỗi ngày; trang Learn hiện bài đang học, Library lọc được theo bài.
- 307 chữ Kanji thêm cho đợt này chưa có âm On/Kun, phải bổ sung và rà ở KJ-01 trước khi mở khu Kanji.

### 18.3a Vòng ghép ô ở Stage 5 — CONFIRMED (2026-11-06)

Thay các câu chọn 1/6 vì ở giai đoạn này người học đã nhớ mặt chữ.

- **Dạng câu Stage 5 còn lại:** nghĩa đơn giản thì ghép nghĩa; nghĩa không ghép được (348/912 từ) vẫn chọn 1/6 để đạt kỹ năng Nghĩa; kỹ năng Kanji đạt qua ghép không gợi ý. Bỏ chọn Kanji 1/6.
- **Vòng ghép:** 6 cặp, ở cuối lượt Stage 5 để không lộ đáp án của các câu còn lại, mỗi vòng ngẫu nhiên một kiểu: Kana ↔ nghĩa, Kanji ↔ nghĩa, Kanji ↔ Kana, Kanji ↔ Hán Việt. Kanji chỉ dùng cho từ đã xem Stage 3.
- **Điểm:** đúng không cộng và không đạt kỹ năng. Ghép sai thì từ ở cột trái bị −1 điểm stage, tối đa một lần mỗi từ mỗi vòng. Chỉ từ đang chạy Stage 5 mới bị trừ.
- Không đổi lịch; không tính vào giãn cách và số thứ tự câu trong ngày.

### 18.4 Card

- 5 loại card, luật bỏ card giàn giáo, điểm card và Practice giữ như V7. Rating của Card vẫn có Easy.
- Card mới đến hạn lần đầu lúc 00:00 ngày học hôm sau.

### 18.5 Khối lượng do người học tự chỉnh

| Cài đặt | Mặc định | Giới hạn | Áp dụng cho |
| --- | --- | --- | --- |
| Từ mới/ngày | 5 (V4, 2026-11-06) | 1–50, nhập số trong Settings | Learn |
| Câu Stage tối đa/ngày | 200 | 20–1000 | Learn |
| Card ôn tối đa/ngày | 120 | 10–500 | Review |
| Card mỗi phiên Review *(2026-11-15)* | 20 | 10–100; hoặc bật "ôn hết trong một lần" (một phiên lấy hết Card đến hạn, tới trần trong ngày) | Review · Từ vựng, Từ Kanji |
| Ngưỡng Card để mở từ mới | 80 | 0–500 | Learn |
| Chữ Kanji mới/ngày | 5 | 0–50 | Kanji |
| Câu Kanji tối đa/ngày | 50 | 10–500 | Kanji |

- **Mở từ mới** khi card đến hạn đầu ngày dưới ngưỡng Card **và** câu Stage đến hẹn đầu ngày dưới "Câu Stage tối đa/ngày". Không có ô cài đặt riêng cho ngưỡng Stage.
- Đổi cài đặt có hiệu lực ngay với phần từ mới còn lại hôm nay; câu và card đã đến hẹn giữ nguyên.
- Settings hiện ước tính thời gian và số từ mới thực tế.
- **Hệ quả của mặc định:** trung bình mỗi từ cần khoảng 24 câu đúng (có Kanji 28, chỉ Kana 16). Với 200 câu/ngày, về lâu dài chỉ học được khoảng 8 từ/ngày, học hết 912 từ trong khoảng 3,5 tháng. 20 từ mới chỉ là mức tối đa.

### 18.5b Lộ trình v2 — CONFIRMED (2026-11-07), thay các mô tả cũ về Stage và Card

Mục tiêu thi JLPT. Stage học thật kỹ, Review thoải mái hơn. Tab Learn có 3 mục và nút Học hỗn hợp; trần câu riêng từng mục.

- **Từ vựng (mọi từ):** thẻ Kana, nghĩa → Stage 2 (mở Stage 5 ở 6 điểm, xong ở 10) → Stage 5 chỉ Kana (xong ở 10). Hỏi nhẹ Hán Việt, không bắt buộc. Có hiện nghĩa thì có chú thích nhỏ "Hán Việt: …". Chưa học Từ Kanji thì không lộ cách viết.
- **Từ Kanji (từ có Kanji):** mở khi từ đã xong Stage 2 và mọi chữ trong từ đã xong giai đoạn Học ở khu Kanji (hoặc đã đánh dấu đã biết). Thẻ Kanji → Stage 4 (mở Stage 6 ở 10 điểm, xong ở 15) → Stage 6 (xong ở 10). Tiến độ tách riêng khỏi Từ vựng.
- **Cấp theo từng kỹ năng:** bắt đầu N5. Đã mở hết mục mới của cấp thì app hỏi có mở cấp sau không; đồng ý mới mở, phần cũ vẫn học tiếp.
- **Card:** mỗi từ tối đa 2 Card. Card Kana tạo khi xong Stage 2: nghĩa → gõ Kana. Card Kanji tạo khi xong Stage 6: luân phiên nhìn Kanji → gõ Kana và Hán Việt (sai một ô là sai cả câu), và nhìn nghĩa → viết rồi tự chấm. Không có trắc nghiệm, ghép, nghe trong Review.
- **Lịch Card:** sai Again, đúng Good, không có Easy, tối đa 90 ngày (đúng liên tục: 2, 11, 46, 90, 90…). Không còn điểm Card, không bỏ Card theo điểm, không gộp Card.
- **Speed Matching:** chỉ ôn vui, không đổi điểm và lịch nào. Chế độ: Hỗn hợp, Kana, Kanji, Hán Việt.
- **Tổng kết ngày (`/learn/summary`):** gồm cả Từ vựng, Từ Kanji và Kanji, lấy từ log. Home có khối riêng cho từng mục.
- **Học hỗn hợp:** luân phiên cụm 5 câu đến hạn của từng mục. Từ mới và chữ mới bắt đầu ở mục của nó.

### 18.6 Khu Kanji — CONFIRMED (2026-11-07)

Mục **Kanji trong tab Learn** (`/learn/kanji`), bên cạnh mục Vocabulary. Bản lai giữa Stage và Card. Bảng riêng `learner_kanji`, `kanji_logs`, `learner_kanji_exclusions`; học Kanji không đổi tiến độ từ vựng và ngược lại.

- **Phạm vi:** 823 chữ, gồm mọi Kanji trong từ vựng (N5 và N4) và 3 chữ chưa dùng. Thứ tự (`kanji.study_order`, seed tính): cấp dễ trước (N5 → N4 → N3 → N1, chữ chưa có cấp cuối cùng); trong một cấp, chữ gặp trước trong lộ trình từ vựng đứng trước, nên chữ của từ đã học và sắp học ra trước.
- **Cấp của chữ:** *(Thay bằng danh sách N5–N2 ngày 2026-11-27, xem `docs/learning-rules-v12.md` §5.2.)* JLPT không còn công bố danh sách chính thức. 145 chữ N5 gốc giữ nguyên; các chữ còn lại lấy từ cấp JLPT cũ trong KANJIDIC2: 4 → N5, 3 → N4, 2 → N3 (gộp cả N2), 1 → N1. Bốn chữ KANJIDIC2 không xếp cấp nằm cuối.
- **Ba giai đoạn:**
  1. **Giới thiệu:** thẻ có chữ, Hán Việt, nghĩa, On, Kun, vài từ chứa chữ đó. Xem xong mới có lịch. Thẻ không tự hiện lại ở các buổi sau, trừ khi sai 3 câu liên tiếp.
  2. **Học:** 12 câu trong 4 buổi, mỗi buổi 3 câu xen kẽ với chữ khác. Đúng +1, tối đa +3/ngày; đúng nhờ gợi ý 0; sai −2, không dưới 0. Câu sai hỏi lại cuối phiên, không tính.
  3. **Ôn dài hạn:** ôn ngay trong khu Kanji, không trộn vào Review. FSRS tối đa 90 ngày, bắt đầu 00:00 hôm sau. Không có Easy. Chỉ có gõ Hán Việt, gõ âm, và viết rồi tự chấm.
- **Hoàn tất Học khi đủ cả 3 điều kiện:** 12 điểm; nghĩa, Hán Việt, âm mỗi mặt đúng ít nhất 2 lần, trong đó gõ Hán Việt và gõ âm mỗi loại ít nhất 1 lần; 3 câu gần nhất đều đúng. Câu về từ không bắt buộc.
- **Dạng bài theo điểm khi Học:** 0–2 chọn nghĩa, chọn Hán Việt; 3–5 chọn chữ từ nghĩa hoặc Hán Việt, chọn On/Kun; từ 6 gõ Hán Việt, gõ âm, câu về từ đã gặp và đã xem Kanji của từ đó. Ôn dài hạn không lặp dạng lần trước.
- **Đáp án nhiễu:** không trùng nghĩa, không trùng âm Hán Việt (so không dấu) với chữ đúng; câu âm chỉ dùng âm cùng loại và không trùng âm nào của chữ. Gõ âm: đủ một âm của chữ là đúng.
- **Lịch khi đúng hết (đã duyệt):** ngày 1 thẻ và 3 câu, ngày 2 và 3 mỗi ngày 3 câu, ngày 5 thêm 3 câu và hoàn tất. Ngày 6 ôn đầu tiên, rồi cách khoảng 2, 11, 46, 163, 498 ngày. Chưa hoàn tất sau 4 buổi thì mỗi ngày thêm một buổi.
- **Mỗi ngày:** mặc định 10 chữ mới, 100 câu, chỉnh trong Settings. Ôn trước, Học sau, rồi tới chữ mới; chữ mới chỉ mở khi còn chỗ cho buổi đầu. Câu chưa làm chuyển sang hôm sau.
- **Quá tải:** câu đến hạn vượt phần còn lại của trần từ 10 câu trở lên thì trang Kanji gợi ý giảm chữ mới (phần Học chiếm khoảng 70% trần) hoặc tăng trần, có lối sang Settings.
- **Đã biết chữ này:** nút và phím K ở thẻ giới thiệu và trong phiên; chữ rời khỏi khu Kanji, không tính vào hạn mức và tổng. Khôi phục ở tab Kanji của Library, điểm và lịch còn nguyên. Không ảnh hưởng từ vựng.
- **Dữ liệu:** 307 chữ điền âm từ KANJIDIC2 (EDRDG, CC BY-SA 4.0), ghi nguồn ở trang Kanji. Danh sách cần người rà soát: `docs/kanji-review.md`. Số nét đã có từ KanjiVG (gói 6).

### 18.7 Việc phải làm trong code

- Thêm lịch Stage và migration; sửa `submit_exercise` (VOC-04) và luật trong `lib/learning`.
- Sửa VOC-02 và VOC-03 để chọn câu theo lịch đến hẹn.
- Tách Dashboard, Learn, Review; thêm khu Kanji. Xem `docs/learning-rules.md` (RULES_V3) và `docs/database.md` §9.
- Dữ liệu đang có: dòng tiến độ hiện tại được chuyển sang lịch Stage, giữ điểm; card đã tạo được giữ.

## 19. Design V9 (2026-11-10) — CONFIRMED; phần Từ vựng / Kanji / Review đã bị V12 thay (§21)

Chủ dự án chốt ngày 2026-11-10. Luật đầy đủ: `docs/learning-rules.md` (`RULES_V9`). Audit, quyết định và chia gói: `docs/upgrade-v9-audit.md`. Khi mâu thuẫn, §19 và `RULES_V9` được ưu tiên hơn §18.

- **6 Stage, hai nhánh:** Từ vựng Kana 1 → 2 → 3 (Stage 3 củng cố nghĩa và Kana); Từ vựng Kanji 4 (thẻ) → 5 → 6 (Stage 6 củng cố Kanji và Hán Việt). Giữ mọi mốc điểm. Stage 4 mở khi xong Stage 3 và chính sách Kanji của từ yêu cầu ở cấp hiện tại; không cần học xong chữ thành phần.
- **Chính sách Kanji của từ:** `KANA_ONLY`, `KANJI_CORE`, `KANJI_DEFERRED`, `KANJI_OPTIONAL`; script đề xuất, chủ dự án duyệt, nhãn đã duyệt không bị ghi đè. Từ `KANJI_OPTIONAL` có nút "Học dạng Kanji".
- **Learn chung:** bài 50 câu (20–100), nhiều bài mỗi ngày, ngân sách 200 câu/ngày cho cả 3 nhóm (không tính câu kiểm tra nhanh) và trần phụ Kanji; câu do AIS xếp; chọn được một nhóm. Bỏ Học hỗn hợp cụm 5 câu.
- **Card:** Card Kana tạo khi xong Stage 3; Card Kanji khi xong Stage 6; Kanji riêng lẻ có 2 Card (mặt chữ ↔ nghĩa, Hán Việt). **Review không gộp:** tab Review có 2 mục riêng (Từ vựng Kana, Từ vựng Kanji), Kanji riêng lẻ ôn trong khu Kanji; mỗi loại có trần riêng. "Chọn Kanji trong 6" là câu trắc nghiệm duy nhất trong phần ôn dài hạn.
- **Kanji riêng lẻ:** giữ 12 câu trong 4 buổi; On/Kun không bắt buộc; thêm bộ thủ, thành phần, hoạt hình thứ tự nét (chỉ xem, không chấm), các dạng bài ghép thành phần, phân biệt chữ gần giống (script đề xuất, chủ dự án duyệt), ghép cặp. Không có mẹo ghi nhớ. Cấp chữ theo danh sách Jonathan Waller; từ "thường viết Kana" theo JMdict.
- **Archive:** nút "Đã học xong" lưu trữ riêng một Card, có kho lưu trữ, khôi phục giữ tiến độ hoặc học lại từ đầu.
- **Prod:** tiến độ từ vựng thử nghiệm bị xóa khi lên V9 (chủ dự án chọn 2026-11-10).
- **Bài Learn (gói 5, 2026-11-13):** nút Learn và "Practice only this" chạy bài `/learn/lesson` (mặc định 50 câu, chỉnh 20–100 trong Settings). AIS chọn từng câu: thẻ giới thiệu xen trong bài, câu kiểm tra nhanh ngay sau thẻ, gọi lại sau 4–6 và 8–12 câu, sai thì kiểm tra lại sau 2 câu. Ngân sách Learn chung 200 câu/ngày (Settings "Learn questions per day"), trần phụ câu Học Kanji 100; câu kiểm tra nhanh và Card Kanji không tính. Bài dở được lưu, tải lại trang hay đổi máy vẫn tiếp tục. Vòng boss mỗi 25 câu, vòng ghép ô Stage 3 cuối bài, tối đa 3 câu sao mỗi bài.
- **Dữ liệu Kanji trực quan (gói 6, 2026-11-14):** cả 823 chữ có nét viết theo thứ tự, thành phần đủ mọi tầng kèm vị trí, bộ thủ Khang Hy (số theo Unicode) và số nét, lấy từ KanjiVG (Ulrich Apel, CC BY-SA 3.0, phải ghi nguồn). Tên tiếng Việt 214 bộ do Claude soạn, chờ chủ dự án duyệt. Cặp chữ gần giống do script đề xuất (so hình nét viết, số nét chênh ≤ 2), giải thích tự động, chỉ cặp đã duyệt mới dùng cho câu hỏi. Gói 7 (2026-11-14) hiện dữ liệu này cho người học: thẻ chữ, trang `/library/kanji/[char]`, nét viết ở câu tự chấm của Review, câu hỗ trợ C/E/F trong bài Learn (xem `docs/learning-rules.md` §13).
- **Learn và Home (2026-11-12):** một ô trên cùng có nút **Learn** trộn cả ba nhóm; ba ô song song Vocabulary, Kanji words, Kanji để theo dõi và học riêng. Bỏ 3 tab trong Learn. Bỏ trang tổng kết ngày `/learn/summary`; tổng kết hôm nay (số câu, tỷ lệ đúng, stage và chữ Kanji xong theo từng nhóm) hiện ngay ở màn kết thúc mỗi phiên Learn, Kanji và phiên hỗn hợp.

- **Lịch học V10 (2026-11-14, CONFIRMED):** chi tiết `docs/learning-rules.md` §0. Lịch Stage bỏ bước tính bằng phút (đúng → 2 ngày, sai → 1 ngày); lặp trong ngày do bài Learn đảm nhận, tối đa 3 câu mỗi mục mỗi ngày, cách 8–12 câu; mọi lịch theo ngày làm tròn về 00:00 giờ VN; bài nạp lại ứng viên khi hết câu. Sau thẻ giới thiệu có 3 câu luyện không điểm (sai thì thêm 1, tối đa 4). Review Kanji words bỏ câu tự viết, thêm chọn Kanji trong 6. Câu ghép thành phần Kanji ngay sau thẻ giới thiệu, 2–3 phần theo vị trí, có giải thích từ dữ liệu đã duyệt. Home: Review là bước 1, Learn là bước 2; "practice" là câu Learn còn lại, "cards" là Card Review.

- **Library V10 (2026-11-14, CONFIRMED):** chi tiết `docs/learning-rules.md` §0b. Một mẫu thẻ cho từ vựng, Kanji, ngữ pháp ("N5 · U1", trạng thái Learning → Reviewing → Learned, ☆ và ✓ Already known); đánh dấu cả unit; hoàn tác "Mark as learned"; dấu sao cho Kanji (vòng học thêm và Card `kanji.star`). Migration `20261121000001`.

- **Review và Learn V11 (2026-11-14, CONFIRMED):** chi tiết `docs/learning-rules.md` §0c. Thẻ sai quay lại trong cùng lượt Review; Progress đo tỷ lệ nhớ thật theo khu, so với mục tiêu 90%; Review xếp Card dễ quên nhất trước và tách Card cùng từ; Learn hỏi từ yếu 3 câu/ngày (ưu tiên), từ vừa 2, từ chắc 1.

- **Thứ tự mở chữ Kanji V12 (2026-11-14, CONFIRMED):** chi tiết `docs/learning-rules.md` §0d. Chữ cần sớm cho từ vựng trước (từ đang ở giai đoạn Kanji → đang chờ → đang học Kana → còn lại); cùng mức thì ít nét trước; thành phần trước chữ ghép.

- **JLPT đợt 1 (2026-11-14, CONFIRMED):** chi tiết `docs/jlpt-rules.md`. Tab chính `/jlpt`: cấp N5/N4, phạm vi toàn bộ hoặc đã học, 5 mảng; đợt 1 có 漢字読み, 表記, 文法形式の判断, 文の組み立て, 即時応答 (dựng từ dữ liệu sẵn có), các dạng khác "Coming soon". Phiên chấm ở server, ghi `jlpt_logs`, không đổi lịch. Migration `20261122000001`.

---

## 20. Ngữ pháp và Thể động từ (2026-11-15) — CONFIRMED, chưa triển khai

Chi tiết: `docs/grammar-rules.md` (GRAMMAR_V1). Thay đoạn "bản xem trước giao diện" ở §18.

- **Grammar là tab chính** trên thanh điều hướng, không trộn vào bài Learn. Trong tab có Bài học, Ôn (FSRS), Luyện thêm, **Thể động từ** (chỉ luyện, không lịch) và **Kiểm tra** (chọn bài Minna đã học xong mọi mẫu và số câu; chỉ câu mức 3; không đổi điểm hay lịch).
- Phạm vi 50 bài Minna no Nihongo sơ cấp (N5: 1–25, N4: 26–50); bổ sung từ vựng bài 49–50.
- Mở bài n: ≥ 50% từ bài n xong Stage 3 và ≥ 50% mẫu bài n−1 học xong. 1 mẫu mới mỗi ngày (1–10, nới từ 1–3 ngày 2026-11-14).
- Mỗi mẫu 30 câu gốc tự soạn, dễ → khó, có kết hợp mẫu cũ; sinh 13 dạng bài, không vùng xám. Chủ dự án duyệt mẫu + 5 câu tiêu biểu theo nhóm 5 bài.
- Học: 40 điểm, 5 buổi (ngày 1, 2, 3, 5, 8), 8 câu mỗi buổi, 3 bậc Hiểu / Dùng / Tạo. Ôn: tối đa 20 mẫu mỗi ngày, 2–3 câu mỗi mẫu, gộp thành Good / Hard / Again, tối đa 90 ngày.

## 21. Design V12 (2026-11-18) — CONFIRMED, IMPLEMENTED (prod 2026-11-19)

Luật đầy đủ: `docs/learning-rules-v12.md` (`RULES_V12`, lõi thuần `lib/v12/*`). Kế hoạch và các gói: `docs/v12-implementation-plan.md`. Khi mâu thuẫn, §21 được ưu tiên hơn §5–§7, §18, §19 với phần Từ vựng, Kanji và Review.

- **Ladder Stage chuẩn 1–5** (STAGE-STD, chốt 2026-12-12; `docs/stage-standardization.md`): gọi thống nhất cả vòng đời một mục bằng một trục Stage — **1** Giới thiệu, **2** Nhớ lại, **3** Tự viết, **4** Review (Card FSRS, giữ nguyên), **5** Đã thuộc (`learned` = kho archive). Bộ thủ đi 1 → 2 → 5. **Chỉ chuẩn hóa cách gọi (gom "Intro"/"Review"/"Card" về "Stage + dạng bài"); bài tập, nội dung, điểm, FSRS y chang.**
- **Ba khu:** Từ vựng Kana (mọi từ, 3 Stage), Kanji (bộ thủ trước — 2 Stage, rồi chữ — 3 Stage), Từ vựng Kanji (3 Stage, mở khi Kana của từ và mọi chữ của từ đã tới Stage 2). Trang `/learn` có ba ô và nút **Learn all**; mỗi khu học riêng ở `/learn/v12/[zone]`, trộn cả ba ở `/learn/v12/all`.
- **Bộ thẻ trong ngày:** mục mới (thẻ giới thiệu + Stage 1), câu Stage đến lượt và Card đến hạn trộn ngẫu nhiên, chia set (kích thước chỉnh trong Settings); lưu ở `daily_decks` nên tải lại trang vẫn giữ thứ tự. Trần mỗi khu, phần vượt chuyển sang hôm sau, cảnh báo 7 ngày.
- **Điểm theo loại thẻ:** đúng +1, sai −1, sàn 0; **2 điểm mỗi loại** để qua Stage (kể cả Stage 1 của Kana / Kanji / Từ vựng Kanji; ngoại lệ: Stage 1 bộ thủ đúng 1 lần, "nghe → chọn Kana" 1 điểm; chủ dự án chốt 2026-11-26, lần 3). Đúng gặp 2 lần/ngày; sai thì hỏi lại sau 5 thẻ, **tới khi đủ điểm trong ngày** (bỏ trần "tối đa 3 lần", chủ dự án chốt 2026-11-26; Card Review vẫn tối đa 3). Stage sau bắt đầu từ ngày học kế tiếp (riêng bộ thủ học Stage 2 ngay trong ngày). Chi tiết: `docs/learning-rules-v12.md` §3.1.
- **Card:** giữ FSRS (tối đa 90 ngày, 00:00 giờ VN). Từ vựng Kana 2 Card (gõ Kana, chọn nghĩa); bộ thủ, chữ, Từ vựng Kanji mỗi mục 1 Card gom nhiều phần. Card ôn ngay trong bộ thẻ của khu, **không còn tab Review**; `/review` chuyển về `/learn`, kho lưu trữ vẫn ở `/review/archive` (nút "I've learned this card" trong lúc ôn).
- **Cân bằng mục mới:** theo thời gian học (phút/ngày hoặc ngày hoàn thành) để ba khu xong cấp cùng lúc, từng cấp N5 rồi N4; hoặc nhập số mục mới thủ công.
- **Đã biết / sao:** "đã biết" của từ và chữ đọc từ `learner_vocabulary_exclusions` / `learner_kanji_exclusions`; bộ thủ có nút "đã biết cả nhóm". Từ / chữ có sao thêm một câu học thêm mỗi ngày, tối đa 2 câu mỗi set, không tính điểm.
- **Dữ liệu:** bảng `learner_items`, `learner_item_types`, `item_cards`, `item_logs`, `daily_decks` (migration `20261128000001`); chuyển tiến độ V11 và bật cho mọi người ở migration `20261129000001` (2026-11-19). Library "Mark as learned" / hoàn tác qua RPC `v12_mark_words_learned` / `v12_undo_mark_words_learned`.
- **Đã gỡ (gói 5, 2026-11-19):** AIS và bài `/learn/lesson`, câu kiểm tra nhanh, vòng boss, vòng ghép ô, các route Stage cũ (`/learn/stage2…5`, `/learn/mixed`, `/learn/intro`, `/learn/build`, `/learn/session`), khu Kanji cũ (`/learn/kanji`), vòng sao cũ (`/learn/starred`), phiên Review cũ (`/review/session`), cùng DAL đọc/ghi bảng V11. Bảng V11 còn nguyên (chỉ đọc) tới gói 6; Progress vẫn đọc log cũ (`exercise_logs`, `review_logs`, `kanji_logs`) để tính chuỗi ngày và tỷ lệ nhớ.

---

## Phụ lục — Quy tắc bảo trì tài liệu

1. Khi một Open Decision được chốt: đổi nhãn PENDING → CONFIRMED tại chỗ, ghi ADR, xóa/đánh dấu dòng trong §14.
2. Khi một tính năng được merge: cập nhật §12 với bằng chứng (file/commit), đổi PROPOSED → IMPLEMENTED.
3. Không ghi API key, password, URL project bí mật vào tài liệu.
4. Mỗi thay đổi lớn tăng phiên bản ở đầu tài liệu.
