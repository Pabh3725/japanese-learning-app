# Duyệt từ vựng N3 — Soumatome 語彙 (bài 51–56) và Mimikara Oboeru (bài 57–63)

Soạn ngày 2026-11-30. **Chờ chủ dự án duyệt.** Sửa trực tiếp `data/n3/vocabularies.csv` (nghĩa, cách đọc, Hán Việt), hoặc ghi chú vào đây rồi báo Claude.

## 0. Nguồn và cách làm

- **Nguồn:** PDF "Từ vựng Soumatome N3" (Tiengnhatvui.com / Cà Fe Muối, 96 trang), do chủ dự án gửi qua Google Drive. Sách có 6 tuần × 6 ngày, mỗi ngày gồm danh sách chính và mục "もっとおぼえましょう!". **File PDF không đưa vào repo.**
- **Tách PDF:** dùng toạ độ chữ (`pdftotext -bbox`), tách ra 1.344 mục: khoảng 549 từ đơn, 752 cụm từ và 43 câu mẫu.
- **Quyết định của chủ dự án (2026-11-30):**
  - Lấy từ đơn, cộng thêm **từ lõi** tách từ mỗi cụm và câu (vd. 日にちを調整する → 日にち, 調整). Bỏ các từ đã có ở N5/N4.
  - **Gộp theo tuần:** tuần 1–6 tương ứng `lesson` 51–56.
- **Tách từ lõi:** dò JMdict theo kiểu longest-match. Động từ đang chia được đưa về thể từ điển (vd. 効いている → 効く). Sau đó Claude rà tay toàn bộ 986 mục: bỏ mảnh vụn, sửa thể từ, soạn nghĩa.
- **Nghĩa tiếng Việt:** từ đơn thì giữ nghĩa trong PDF, đã chuẩn hoá (bỏ ký hiệu `a-`, `a-i`). Từ lõi tách từ cụm thì do Claude soạn, vì PDF chỉ dịch nghĩa cả cụm. Khoảng 50 cặp trùng nghĩa với N5/N4 hoặc trùng nhau trong N3 đã được tách nghĩa cho rõ, theo luật một đáp án duy nhất ở data-spec §5.
- **Hán Việt** lấy theo từng chữ từ `kanji.csv`. **Romaji** sinh bằng wanakana.
- **Mã:** Soumatome `n3-0001`–`n3-0894` (`sort_order` 1948–2841); Mimikara `n3-0895`–`n3-1331` (`sort_order` 2842–3278). Không có `n3-0671`: mã này (召し上がる) bị bỏ vì trùng N4 (mục 6.1) và không dùng lại. 溶かす thêm lại sau, nên nằm cuối bài 63 (`n3-1331`). `jlpt_level` 3, `emoji` để trống.

## 1. Số lượng

| Bài | Tuần (chủ đề chính) | Số từ |
| --- | --- | --- |
| 51 | Tuần 1: nhà bếp, nấu ăn, dọn dẹp, giặt giũ, trẻ con, vật nuôi | 160 |
| 52 | Tuần 2: ngày tháng, đi lại, tàu xe, ô tô, ngân hàng, bưu điện | 177 |
| 53 | Tuần 3: quan hệ, cơ thể, thời trang, mua sắm, nhà hàng, tiền bạc | 153 |
| 54 | Tuần 4: trường học, thi cử, việc làm, máy tính, email | 154 |
| 55 | Tuần 5: gia đình, kính ngữ, tính cách, sức khoẻ, trạng thái | 125 |
| 56 | Tuần 6: phó từ, từ tượng thanh, động từ ghép | 125 |
| | **Tổng Soumatome** (261 từ chỉ có Kana) | **894** |
| 57 | Mimikara #1–120: danh từ (con người, đời sống, công việc) | 47 |
| 58 | Mimikara #121–310: động từ, danh từ gốc động từ, tính từ | 88 |
| 59 | Mimikara #311–410: danh từ (xã hội, sự việc) | 56 |
| 60 | Mimikara #411–550: động từ, Katakana | 61 |
| 61 | Mimikara #551–635: tính từ, phó từ | 35 |
| 62 | Mimikara #636–715: danh từ (Hán ngữ) | 57 |
| 63 | Mimikara #716–880: động từ, Katakana, phó từ, liên từ | 92 |
| | **Tổng Mimikara** | **436** |
| | **Tổng N3** | **1.330** |

Files:

- `data/n3/vocabularies.csv`: cùng cột với `data/n5/vocabularies.csv`, ghép thẳng được.
- `data/n3/sources.csv`: nguồn của từng mã: sách (`soumatome` hoặc `mimikara`), vị trí trong sách (tuần/ngày hoặc số thứ tự), cụm gốc (chỉ Soumatome) và nghĩa gốc. Dùng để đối chiếu khi duyệt.
- `data/n3/kanji-additions.csv`: 121 chữ Kanji mới (71 từ Soumatome, 50 từ Mimikara), xem mục 4.

## 2. Đã bỏ vì trùng N5/N4 (35 từ)

洗濯, 散歩, 予約, キャンセル, あう, 貯金, けんか, いやがる (嫌がる), ふる (降る), 結婚, 人気, 酔う, 入学, 計算, 合格, 遅刻, 留学, 翻訳, 参加, 整理, 入力, ご主人, 注意, 説明, たまに, がっかり, きちんと, 掃除, もともと, 卒業, 食事, コピー, 連絡, うわさ, 緊張.

Đã bỏ thêm 6 từ vì chỉ khác cách viết với từ N5: 湯 (お湯), 寺 (お寺), 酒 (お酒), 弁当 (お弁当), ゴミ (ごみ), お目にかかる (お目にかかります).

Giữ hai từ trùng cách đọc nhưng khác nghĩa với từ cũ: ひく (bị xe cán, khác 引く) và 好く (khác すく).

## 3. Đã bỏ khi rà tay (50 mục)

Gồm mảnh vụn do tách cụm (に連れて, がいい, をして, がする, ました, だった…), số đếm và cụm số (４人, ３割, ８歳…), từ N5 bị tách lẻ (仕事, 買い物, 見, 気…), và mảnh câu kính ngữ (お生, お上, 持ち…). Những câu kính ngữ nào có từ riêng thì đã lấy từ đó: 召し上がる, とんでもない, 失礼します, お気の毒に, ご無沙汰.

## 4. Kanji mới (121 chữ) — cần duyệt Hán Việt

Các chữ này đều nằm ngoài danh sách N5–N2. `jlpt_level` theo kanji-data: 1 = N1, `—` là nguồn để trống. Âm On/Kun và số nét lấy từ kanji-data (KANJIDIC2). **Hán Việt và nghĩa do Claude soạn.** Cần xem kỹ 4 chữ: **匂** (chữ Quốc tự Nhật, tạm ghi MÙI), **尻** (KHÀO), **浜** (BANH), **剥** (BÁC).

| Chữ | Hán Việt | Nghĩa | On | Kun | Cấp |
| --- | --- | --- | --- | --- | --- |
| 井 | TỈNH | cái giếng | セイ,ショウ | い | 1 |
| 蛇 | XÀ | con rắn | ジャ,ダ,イ,ヤ | へび | 1 |
| 敷 | PHU | trải; lát | フ | し.く,し.き | 1 |
| 剥 | BÁC | bóc; lột | ハク,ホク | へ.ぐ,へず.る,む.く,む.ける,は.がれる,は.ぐ,は.げる,は.がす | — |
| 養 | DƯỠNG | nuôi dưỡng | ヨウ,リョウ | やしな.う | 1 |
| 酢 | TẠC | giấm | サク | す | 1 |
| 汁 | TRẤP | nước canh; nước cốt | ジュウ | しる,つゆ | 1 |
| 炊 | XUY | nấu (cơm) | スイ | た.く,だ.き | 1 |
| 器 | KHÍ | đồ đựng; dụng cụ | キ | うつわ | 1 |
| 振 | CHẤN | vẫy; lắc | シン | ふ.る,ぶ.る,ふ.り,ぶ.り,ふ.るう | 1 |
| … | | | | | |

Bảng đầy đủ 121 chữ nằm trong `data/n3/kanji-additions.csv`. 50 chữ thêm cho Mimikara cũng là N1 theo danh sách Waller, gồm cả chữ quen như 応, 基, 条, 影, 検, 環.

## 4b. Mimikara Oboeru N3 (bổ sung 2026-11-30)

- **Nguồn:** PDF "880 từ vựng Mimikara Oboeru N3" (Tiengnhatvui.com, bảng của Phạm Hiệp, 36 trang), do chủ dự án gửi qua Google Drive. **Không đưa vào repo.** PDF là ảnh scan, nên Claude đọc từng trang rồi chép lại. Cả 888 cặp từ–cách đọc (một số STT gộp 2–3 từ) đều khớp JMdict, trừ 熱中する (JMdict chỉ có 熱中).
- **Chuẩn hoá:** tính từ đuôi な bỏ な cho khớp quy ước cũ (幸せな → 幸せ). STT ghi nhiều cách viết thì tách thành từng từ (起きる/起こる) hoặc lấy cách viết thông dụng (降りる, 生む, 周り).
- **Lọc trùng:** 269 từ đã có ở N5/N4 và 161 từ đã có trong Soumatome thì bỏ. Bỏ thêm 20 từ chỉ khác cách viết với từ Soumatome hoặc N5: 我慢 (がまん), 叩く, 畳む, 腐る, 積もる, 結構, 握る, 譲る, 埋める, 詰まる, 詰める, 揺れる, 濡らす, 酸っぱい, 臭い, 様々, 溶かす, 炒める, 繰り返す (くり返す), 寺 (お寺).
- **Nghĩa:** giữ nghĩa trong PDF, đã chuẩn hoá: viết thường chữ đầu, ngăn bằng `; `. Khoảng 250 nghĩa Claude đã sửa hoặc soạn lại, vì nghĩa gốc bị sai (見かける "thông báo, yết thị", 当たる "bị đánh"), bị trùng với từ khác, hoặc quá chung (danh từ gốc động từ như 遅れ, 違い, 帰り).
- **Bài:** chia theo khối từ loại trong sách, thành bài 57–63 (xem mục 1). Đây là cách Claude chọn tạm; muốn chia kiểu khác (vd. đều 100 STT mỗi bài) thì chỉ cần đổi cột `lesson`.

## 5. Chuẩn bị import (đã làm 2026-11-30, chưa chạy migration và seed)

1. **Migration** `supabase/migrations/20261217000001_vocab_n3_lessons.sql`: CHECK `vocabularies.lesson` nới từ 1–50 lên 1–63.
2. **Seed**: `scripts/seed/schema.ts` cho `lesson` tối đa 63. Từ N3 và 121 chữ Kanji mới đã ghép vào `data/n5/vocabularies.csv` và `data/n5/kanji.csv`. `data/n3/` giờ chỉ còn `sources.csv`.
3. **Dữ liệu Kanji kèm theo**: đã chạy lại `kanji_frequency.csv` (`v12_data.py`) và `pnpm kanji:visual` (`kanji_visual.json`, `kanji_similar.csv` — 200 cặp gần giống mới, chưa duyệt). `kanji_policy.csv` có thêm 1.330 dòng N3 do `pnpm policy:propose` đề xuất: KANJI_CORE N3 624 từ, KANA_ONLY 351 từ, KANJI_DEFERRED N2 172 từ, KANJI_DEFERRED N1 183 từ.
   - **Chưa đụng tới:** khi chạy lại, `policy:propose` đề xuất đổi 108 dòng N5/N4, phần lớn là 89 từ N5 chuyển sang KANJI_DEFERRED N4 vì cấp chữ đổi theo danh sách Waller (vd. 私). `radical_meanings.csv` cũng lệch số đếm vì lý do này. Hai thay đổi này có từ đợt Kanji N3–N2, không thuộc phần N3, nên Claude giữ nguyên dòng cũ. Cần quyết định riêng.
4. **App**: engine V12 đã có sẵn cấp `[5, 4, 3, 2]` nên từ N3 tự nối tiếp sau N4. Đã thêm thẻ "N3 completed" ở trang Progress và sửa mô tả trang Library. Bộ lọc Level/Unit trong Library lấy theo dữ liệu nên tự có N3 và U51–U63.
5. **Kiểm tra**: `pnpm seed --check` OK (không có cảnh báo trùng nghĩa nào của N3); `pnpm test` 377/377; `tsc` và `eslint` sạch. Romaji của 5 từ có âm ngoại lai (ソファー, ウィスキー, ファストフード, プロフェッショナル, オフィス) đã sửa theo quy ước cũ (`fa`, `fi`, `wi`), vì test gõ romaji báo lỗi.

**Còn lại khi import:** chạy migration rồi `pnpm seed` trên dev và xem thử app, sau đó làm như vậy trên prod.

## 6. Rà lần 2 (2026-11-30)

**Chủ dự án duyệt 2026-11-30: đã áp dụng 6.1 và 6.2 vào dữ liệu; Hán Việt (6.3) giữ như hiện tại.**

Cách làm: Claude đọc lại cả 1.330 dòng, mỗi dòng đặt nghĩa tiếng Việt cạnh nghĩa JMdict và Hán Việt. Script kiểm tra thêm ba việc: Hán Việt có đủ âm cho từng chữ Kanji không, từ có trong JMdict không, và động từ N3 có trùng với từ N5/N4 đang lưu ở thể ます không. Hai việc đầu không ra lỗi nào.

### 6.1 Lỗi nên sửa

| Mã | Từ | Hiện tại | Vấn đề | Đề xuất |
| --- | --- | --- | --- | --- |
| n3-0671 | 召し上がる | dùng; ăn uống (kính ngữ) | Trùng n4-0894 召し上がります | Bỏ |
| n3-1331 (Mimikara #783) | 溶かす | — | Bị bỏ nhầm: cách đọc とかす trùng với n3-0369 とかす (chải tóc), nhưng là từ khác | Thêm lại: とかす, "làm tan; nấu chảy", bài 63 |
| n3-0868 | 受け取る | nhận lấy hành lý | Nghĩa lấy theo cụm 荷物を受け取る | nhận; lĩnh |
| n3-0336 | 手数料 | tốn tiền dịch vụ | Nghĩa lấy theo cụm 手数料がかかる | phí dịch vụ; phí thủ tục |
| n3-0832 | ぺらぺら | lưu loát; liền tù tì; trôi chả | Lỗi chữ từ PDF | lưu loát; nói tía lia |
| n3-1103 | 飛ばす | bay; thổi đi; bắn; phóng | "bay" là nghĩa tự động từ (飛ぶ) | làm bay; thổi bay; bỏ qua |
| n3-1097 | 刺さる | đâm; chích | Là tự động từ, dễ lẫn với 刺す | bị đâm; găm vào |
| n3-0904 | 就職 | tìm việc; xin việc | "Tìm việc" là 就職活動 | có việc làm; vào làm (công ty) |
| n3-1158 | 完全 | toàn bộ; nguyên vẹn | Lệch nghĩa chính | hoàn toàn; hoàn hảo |
| n3-0801 | さっぱり | thoải mái; toàn bộ | "Toàn bộ" sai | sảng khoái; (không) chút nào |

### 6.2 Nên sửa cách diễn đạt

| Mã | Từ | Hiện tại | Đề xuất |
| --- | --- | --- | --- |
| n3-0347 | もてる | được yêu thích; đắt khách (về tình cảm) | được người khác giới mến; đào hoa |
| n3-0457 | 煙い | khói mù (cay mắt) | đầy khói; cay mắt vì khói (là tính từ) |
| n3-1159 | 盛ん | thịnh vượng | thịnh hành; sôi nổi |
| n3-1123 | 感じる | cảm giác; cảm thấy | cảm thấy; cảm nhận |
| n3-1152 | 豊か | giàu có | phong phú; sung túc |

### 6.3 Hán Việt: giới hạn của dữ liệu hiện có (cần chủ dự án quyết)

`kanji.csv` chỉ ghi một âm Hán Việt cho mỗi chữ, và data-spec §4 yêu cầu Hán Việt của từ phải khớp từng chữ. Vì vậy có vài từ ra âm không quen:

- 計画 → KẾ HOẠ (quen gọi là kế hoạch), vì 画 = HOẠ.
- 重要 → TRÙNG YẾU (trọng yếu), vì 重 = TRÙNG.
- 実行 → THẬT HÀNH, 実力 → THẬT LỰC (thực), vì 実 = THẬT.
- 宣伝, 伝言, 伝わる, 手伝い → TRUYỆN (truyền), vì 伝 = TRUYỆN.

Bốn chữ này đã có từ trước trong `kanji.csv`, Claude không đổi. **Chủ dự án quyết định giữ như hiện tại** (không thêm cơ chế ghi đè Hán Việt theo từ).

Ngoài ra vẫn cần duyệt Hán Việt của 4 chữ mới chưa chắc: 匂, 尻, 浜, 剥 (mục 4).

### 6.4 Đã xem, không phải lỗi

- Khoảng 20 từ kana có nghĩa JMdict lệch hẳn, vì script lấy nhầm mục đồng âm. Ví dụ: ほうき ra "abandonment", ふきん ra 付近, ほこり ra 誇り, かび ra 華美, まし ra "hemp yarn", そろう ra 疎漏, くじ ra 孔子. Nghĩa tiếng Việt của các từ này đúng.
- Một số từ kana trùng cách đọc với từ Kanji khác: ふきん (付近), いためる (痛める), とかす (溶かす). Đây là đặc điểm của tiếng Nhật, giữ nguyên.
