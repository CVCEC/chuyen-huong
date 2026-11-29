"""Nhập bài thơ Lên Sáu / Lên Tám từ kho CVCEC/baihoccuocsong vào app.

Cách chạy (từ thư mục vietclass-app):
    python3 tools/nhap_tho.py <đường-dẫn-tới-kho-baihoccuocsong>

Chỉ đọc dữ liệu (data/lensau/khoNN.js, data/lentam/khoNN.js), không chạy mã JS.
Âm thanh KHÔNG chép vào app: app phát thẳng từ https://cuocsong.cvcec.org/.
Không sửa nội dung bài: giữ nguyên chữ, chỉ chọn các trường app cần.
"""
import glob, json, os, sys, unicodedata

GOC_AM_THANH = "https://cuocsong.cvcec.org/"


def doc_du_lieu(tep):
    s = open(tep, encoding="utf-8").read()
    return json.loads(s[s.index("{"): s.rindex("}") + 1])


def nfc(s):
    return unicodedata.normalize("NFC", s)


def chuyen(d, bo):
    cau = []
    for kho_tho in d["tho"]:
        for chu, bd, kt in kho_tho:
            cau.append({"chu": nfc(chu), "bd": bd, "kt": kt})
    viet = (d.get("viet") or {}).get("mam") or {}
    return {
        "ma": f"{bo}-{d['kho']:02d}",
        "bo": bo,
        "so": d["kho"],
        "tieuDe": nfc(d["tieuDe"]),
        "tieuDeEn": d.get("tieuDeEn", ""),
        "chuDe": nfc(d.get("chuDe", "")),
        "cau": cau,
        "soCauMoiKho": len(d["tho"][0]),
        "amTho": GOC_AM_THANH + d["amThanh"]["tho"],
        "amGiang": GOC_AM_THANH + d["amThanh"]["giang"] if d["amThanh"].get("giang") else None,
        "giangGiay": d["amThanh"].get("giangGiay"),
        "dichXuoi": [{"vi": nfc(x["vi"]), "en": x.get("en", "")} for x in d.get("dichXuoi", [])],
        "tuKho": [{"tu": nfc(x["tu"]), "nghia": nfc(x["nghia"]), "en": x.get("en", "")} for x in d.get("tuKho", [])],
        "cauHoi": [{"hoi": nfc(x["hoi"]), "chon": [nfc(c[0]) for c in x["chon"]], "dung": x["dung"], "giai": nfc(x.get("giai", ""))} for x in d.get("cauHoi", [])],
        "vietMam": {"cau": nfc(viet.get("cau", "")), "them": [nfc(t) for t in viet.get("them", [])]} if viet else None,
        "baiHoc": [nfc(x) for x in d.get("baiHoc", [])],
        "baiHocEn": d.get("baiHocEn", ""),
        "viecTot": nfc(d.get("viecTot", "")),
        "keBoMe": [nfc(x) for x in d.get("keBoMe", [])],
        "nguon": nfc(d.get("nguon", "")),
    }


def main():
    kho = sys.argv[1]
    ra = {}
    for bo in ("lensau", "lentam"):
        tep = sorted(glob.glob(os.path.join(kho, "data", bo, "kho[0-9]*.js")))
        ds = [chuyen(doc_du_lieu(t), bo) for t in tep]
        ds.sort(key=lambda x: x["so"])
        ra[bo] = ds
        print(f"{bo}: {len(ds)} bài")
    dich = os.path.join(os.path.dirname(__file__), "..", "src", "noi-dung", "tho.json")
    with open(dich, "w", encoding="utf-8") as f:
        json.dump(ra, f, ensure_ascii=False, indent=1)
    print("Đã ghi", os.path.normpath(dich))


if __name__ == "__main__":
    main()
