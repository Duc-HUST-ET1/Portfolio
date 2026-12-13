# UI stress test

Ngày kiểm tra: 13/12/2026. Đã áp dụng sửa lỗi trong phạm vi yêu cầu thiết kế lại toàn bộ giao diện. Không có bước chờ phê duyệt sửa lỗi còn lại.

## 1. Những điểm đã vỡ và cách sửa

“Source” là hành vi xác định từ code trước khi sửa; “Browser” là lỗi đã đo trên giao diện trong quá trình phát triển. Không khẳng định đã chụp baseline cho mọi tổ hợp dữ liệu.

| # | Mức độ | Field / giá trị thử | Hiện tượng | Sửa và vị trí |
| --- | --- | --- | --- | --- |
| 1 | Broken | Màn hình 320px, root font 200% | Browser: dải chủ đề và skip link làm trang rộng hơn viewport; các vòng trang trí xoay cũng góp phần gây overflow | Text kế thừa `overflow-wrap: anywhere`, giới hạn skip link theo viewport; `max-width: 100%` cho text column; chỉ clip canvas trang trí, không clip nội dung dự án. `src/styles/global.css:3`, `:18`; `src/styles/layout.css:76`, `:83`. Đo lại: clientWidth = scrollWidth = 320. |
| 2 | Broken | 1.000 dự án | Source: `.map` dựng toàn bộ card và toàn bộ nội dung dài | Phân trang 6 card, tìm trên toàn bộ dữ liệu trước khi chia trang; số lượng format `1,000`. `src/components/sections/ProjectsSection.tsx:54`. Browser xác nhận trang 2 bắt đầu ở mục 7, tìm được mục 1.000. |
| 3 | Ugly | URL ảnh `/__missing-portrait__.jpg`, `/__missing-project__.jpg` | Source: ảnh không có `onError`, để biểu tượng ảnh hỏng | Fallback qua cùng component ảnh: hero về sơ đồ khái niệm, project về artwork. `src/components/ui/ContentImage.tsx:4`. Browser đã xác nhận cả hai fallback. |
| 4 | Ugly | `responsibilities: []`, `achievements: []` | Source: biểu thức `length || length` bên trái `&&` có thể render `0` | Lọc chi tiết, chỉ render list khi `details.length > 0`. `src/components/sections/ExperienceSection.tsx:18`. |
| 5 | Ugly | Chỉ `endDate: '2020-12-31'`, hoặc chỉ `endDate: null` | Source: đầu ngày rỗng tạo dấu `–` thừa | Format tháng/năm bằng `Intl.DateTimeFormat`, loại đầu rỗng rồi join; `null` theo contract vẫn là Present. `src/components/sections/ExperienceSection.tsx:5`. |
| 6 | Fragile | 12 tags; tag `customer-feedback-from-enterprise-onboarding` | Source: toàn bộ tag tạo khối metadata cao; chuỗi không có dấu cách cần được reflow | 6 tag đầu, disclosure `+6 more` mở được; mọi giá trị vẫn truy cập được. `src/components/sections/ProjectsSection.tsx:43`, `src/styles/layout.css:149`. Browser đã mở disclosure. |
| 7 | Fragile | Tên, email, tiêu đề và mảng không giới hạn | Schema hiện kiểm tra ý nghĩa/định dạng, chưa có max length hoặc max số record | Giữ validation hiện tại; UI wrap tên/email, không cắt số, phân trang projects. Nguồn: `src/content/validate.ts:59`; xử lý ở `src/styles/global.css:3` và `ProjectsSection.tsx:54`. Đây là giới hạn dữ liệu đã ghi nhận, không thêm hạn mức tùy ý vào dữ liệu thật. |

## 2. Quyết định thiết kế đã chọn

- Tên, email, tiêu đề và mô tả ngắn: xuống dòng để đọc đầy đủ, không dùng ellipsis.
- Mô tả dài, đóng góp và technical highlights: disclosure native; nội dung đầy đủ vẫn trong DOM và đọc được khi mở.
- Tag bổ sung: disclosure có nhãn số lượng, không ẩn vĩnh viễn.
- Danh sách lớn: phân trang thay vì virtualize, phù hợp card có chiều cao thay đổi và nội dung mở rộng. Chỉ 6 card nằm trong DOM mỗi trang; dữ liệu 1.000 mục vẫn ở memory, tìm kiếm tuyến tính.
- Metadata tùy chọn: bỏ dòng khi trống. Không thêm biography, liên hệ hay kinh nghiệm giả để lấp chỗ trống.
- Ảnh rất ngang/dọc: cùng vùng tỷ lệ với `object-fit: cover`; đây là ảnh minh họa, không phải trình xem ảnh gốc.

## 3. Những trường hợp giữ được bố cục

Đã xác nhận bằng browser checks: Demo và Worst case ở 320/375/768/1440/2560px; font 200% ở 320/1440px; landscape 812×375; dark mode; RTL smoke check; Empty và One; không tràn ngang trong các phép đo đó. Tên dài có dấu, chuỗi tiếng Việt/CJK/emoji, email dài và nhãn CV dài đều có trong fixture Worst case. Test bàn phím bao gồm Escape, Space để mở disclosure và skip link. Các liên kết không an toàn/draft vẫn được lọc, được bảo vệ bởi 10 content tests hiện có.

Đã chụp và xem các ảnh desktop light/dark, mobile và Worst case. Các ảnh nằm tại `/tmp/portfolio-ui-check`. Root font 200% là mô phỏng tăng cỡ chữ, không phải thao tác browser zoom native. Chưa kiểm tra trên màn hình cảm ứng thật, VoiceOver/NVDA hoặc mọi tổ hợp media preference. RTL được kiểm tra không tràn ngang, không phải bản dịch RTL hoàn chỉnh.

## 4. Bản đồ giá trị được render

Nguồn dữ liệu chung: `src/content/types.ts` → các selectors → `src/pages/HomePage.tsx`. Ràng buộc ở `src/content/validate.ts`; không có backend, database hay form nhập nội dung trong dự án. “Unbounded” nghĩa là không có max length/max count trong validation, không có nghĩa UI kiểm thử mọi độ dài có thể có.

| Field | Nguồn render | Kiểu / giới hạn | Tùy chọn? |
| --- | --- | --- | --- |
| `profile.name`, `headline` | `HeroSection.tsx` | string, unbounded; fallback thông điệp theo chủ đề | Có |
| `shortIntroduction`, `location` | `HeroSection.tsx` | string, unbounded; introduction có fallback | Có |
| `biography` | `AboutSection.tsx` | string, unbounded; chia paragraph | Có; thiếu thì không có About |
| `availabilityStatus` | `HeroSection.tsx` | enum open-to-opportunities / not-looking / unspecified | Có |
| `image.src`, `alt`, `width`, `height` | `ContentImage.tsx` / Hero | path/URL an toàn, alt không rỗng, dimension dương nếu có; kích thước unbounded | Có |
| `resumeLink.label`, `href`, `target` | Hero | label unbounded, URL http(s), enum target | Có |
| `project.title`, `subtitle`, `shortDescription`, `role` | `ProjectsSection.tsx` | string unbounded; title/shortDescription không rỗng để published record được chọn | Title/description bắt buộc; còn lại có thể thiếu |
| `featured`, `status`, index | ProjectCard | boolean; enum planned/in-progress/completed/archived; index tính từ trang, format Intl | Có trừ index |
| `longDescription` | ProjectCard disclosure | string unbounded, chia paragraph | Có |
| `contributions[].label`, `.description` | ProjectCard disclosure | string + array unbounded; lọc item rỗng | Có |
| `technicalHighlights[]` | ProjectCard disclosure | string + array unbounded | Có |
| `technologies[]`, `tags[]`, số tag thêm | ProjectCard | string + array unbounded; 6 mục đầu, phần còn lại mở rộng | Có |
| `coverImage.src/alt/width/height` | ContentImage / Project | cùng ràng buộc image; tỷ lệ cực đoan có fixture ngang/dọc | Có |
| `links[].label/href/kind/target` | ProjectCard / Research | label unbounded; URL an toàn, enums kind/target | Có; nhãn rỗng hoặc URL không an toàn bị loại |
| `projects.length`, số kết quả, trang hiện tại/tổng | ProjectsSection | array unbounded; format Intl; page size 6 | Mảng có thể rỗng |
| `skillCategory.title/description` | SkillsSection | string unbounded; title không rỗng | Category có thể thiếu → Other skills |
| `skill.name/description` | SkillItem | string unbounded; name không rỗng để được chọn | Description có thể thiếu |
| `research.title/description/date` | ResearchSection | string unbounded; ngày ISO YYYY-MM-DD nếu có | Title bắt buộc |
| `publication.venue/citation/status` | ResearchSection | string unbounded; status preprint/submitted/published | Có |
| `topics[]`, related project names | ResearchSection | array/string unbounded; chỉ tham chiếu project đã công bố tồn tại | Có |
| `experience.role/organization/location/description` | ExperienceSection | string unbounded; role/organization không rỗng | Location/description có thể thiếu |
| `responsibilities[]`, `achievements[]` | Timeline | string/array unbounded; lọc item trống | Có |
| `startDate`, `endDate` | Timeline | ngày ISO hợp lệ; end có thể null = Present; range không đảo | Có |
| `education.program/institution/fieldOfStudy/description` | Timeline | string unbounded; program/institution không rỗng | Hai trường cuối có thể thiếu |
| `socialLink.label/href/target` | ContactSection | string unbounded; http(s)/mailto hợp lệ, target enum | Mảng rỗng thì Contact không render |
| Nav labels, theme labels, section labels | Cấu hình layout / static UI | chuỗi giao diện cố định; không nhận bản dịch/runtime user input | Luôn có |
| Navigation hiện hành, menu expanded, theme selection | Header / ThemeControl | trạng thái UI; aria-current/expanded/native radios | Luôn có |

Các field trong model nhưng hiện không render (ví dụ project gallery, project date, skill iconId) không được coi là bề mặt đã stress test. Nhiều enum project status/publication status có thể được render nhưng fixture không phủ từng giá trị; không khẳng định exhaustive enum coverage. Không có tiền tệ, progress bar, realtime timestamp, avatar initials hoặc API loading/error state ở bề mặt hiện tại nên không áp dụng các mục đó trong catalog.

## 5. Fixture và cách mở

`src/dev/fixtures.ts` cung cấp cùng kiểu `PortfolioContent` với dữ liệu thật; tên và liên hệ thử dùng miền example.com, không thêm vào content registry. Mỗi mode thay toàn bộ dataset ở biên đầu vào, không chỉnh markup để tạo lỗi.

- Demo data: nội dung đã công bố hiện tại.
- Worst case: tên ghép dài; nhãn nhiều ngôn ngữ; email/URL dài; tên một ký tự; tiêu đề trùng nhưng ID khác; trường thiếu; 12 tags; mô tả dài; text chứa markup literal; ảnh lỗi và ảnh tỷ lệ ngang/dọc.
- Empty: không có hồ sơ và collection; navigation chỉ còn Overview.
- One: tên Jo và 1 dự án tối giản; đúng số ít `1 project`.
- 1,000 rows: archive 1.000 record, ID duy nhất; 6 card/trang và tìm được record cuối.

Mở `http://127.0.0.1:5173/?data=worst`, chọn mode ở bộ điều khiển phía dưới. Bộ điều khiển chỉ hoạt động trong dev; bản production không nhận fixture qua URL.
