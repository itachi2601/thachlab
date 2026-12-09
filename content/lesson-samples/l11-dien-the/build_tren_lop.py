"""Bản chiếu "trên lớp" Bài 20 (mẫu chuẩn của skill ban-chieu-tren-lop): tren-lop.src.html + Hình 1–3 từ theory.html
+ QR đề 1215 (build_qr.mts) -> tren-lop.html và public/dev/tren-lop/l11-dien-the(.html, -ghi-chu.html). Khung CSS/JS chung:
scripts/tren-lop/khung.css, khung.js. Chạy sau build_figs.py. Không đăng DB."""
import pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[3] / "scripts" / "tren-lop"))
from build import dung
dung(__file__, qr="tren-lop-qr.svg")
