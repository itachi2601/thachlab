"""Bản chiếu trên lớp Làm quen với Vật lí -> tren-lop.html + public/dev/tren-lop/l10-lam-quen-voi-vat-li.html (khung chung scripts/tren-lop/build.py). Không đăng DB.
Riêng bài này: <figure> đầu của theory.html (ảnh nguyên tử coban STM) không đánh số "Hình", nên <!--HINHn--> tìm theo số trong figcaption thay vì theo thứ tự figure."""
import pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[3] / "scripts" / "tren-lop"))
import build


def hinh_theo_so(h, here):
    figs = re.findall(r"<figure\b[^>]*>(.*?)</figure>", (here / "theory.html").read_text(encoding="utf8"), re.S)
    so = {int(m.group(1)): f for f in figs if (m := re.search(r"<figcaption>\s*Hình\s*(\d+)", f))}
    for n in sorted({int(x) for x in re.findall(r"<!--HINH(\d+)-->", h)}):
        media = re.sub(r"<figcaption>.*?</figcaption>", "", so[n], flags=re.S).strip()
        media = re.sub(r'\s(loading|style)="[^"]*"', "", media) if media.startswith("<img") else media
        h = h.replace(f"<!--HINH{n}-->", media + f'<span class="nho hso">Hình {n}</span>')
    return h


build.hinh_web = hinh_theo_so
build.dung(__file__, qr="tren-lop-qr.svg")
