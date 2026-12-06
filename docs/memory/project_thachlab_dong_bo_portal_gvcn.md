---
name: project_thachlab_dong_bo_portal_gvcn
description: "Kết nối portal Cao Thắng (dashboard_gvcn.php) → thachlab: đọc trong tab đã đăng nhập, nạp homeroom_portal_snapshots; có UI ở tab Sinh hoạt lớp"
metadata:
  type: project
---

6/12/2026 thầy yêu cầu kết nối `portal.caothang.edu.vn/giang_vien/dashboard_gvcn.php?lop=30012613`.
Portal không có API → chọn cách đọc HTML trong tab thầy đã đăng nhập (không giữ mật khẩu/cookie, không POST).
Skill `/dong-bo-portal-gvcn`, script `scripts/portal-caothang/`, bảng `homeroom_portal_snapshots` (migration 20261206100000).
Không ghi vào `homeroom_term_records` vì cột conduct ở đó là hạnh kiểm do GVCN tự xếp (tot/kha/tb/yeu) và SV đọc được bảng đó.
File JSON lưu ở `~/Documents/CTTC/10-Công tác chủ nhiệm/portal-gvcn/`.
**Why:** thầy muốn số liệu portal (rèn luyện, nợ) cạnh dữ liệu thachlab. **How to apply:** UI ở `components/dashboard/HomeroomPortalSnapshot.tsx` (tab Sinh hoạt lớp → "Số liệu portal trường"), đọc bản chụp mới nhất.
Liên quan [[project_thachlab_bien_ban_shcn_skill]], [[project_shcn_3_nam]].
