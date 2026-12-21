#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""تغيير اسم البراند في كل الموقع من مكان واحد.

الاستخدام:
    python3 tools/rebrand.py "اسم البراند الجديد"

يقوم بتبديل الاسم القديم (براند تجريبي) بالاسم الجديد في index.html فقط،
مع تحديث عنوان الصفحة ووصفها. لا يحتاج أي مكتبات إضافية.
"""
import re
import sys
import pathlib

OLD = "متجر ممدوح"
ROOT = pathlib.Path(__file__).resolve().parent.parent
TARGETS = ["index.html", "dashboard.html"]


def main() -> int:
    if len(sys.argv) < 2 or not sys.argv[1].strip():
        print('الاستخدام: python3 tools/rebrand.py "اسم البراند الجديد"')
        return 1

    new = sys.argv[1].strip()
    changed = 0

    for name in TARGETS:
        path = ROOT / name
        text = path.read_text(encoding="utf-8")
        count = text.count(OLD)
        if count:
            text = text.replace(OLD, new)
            path.write_text(text, encoding="utf-8")
            changed += count
            print(f"{name}: تم تبديل {count} مرة")

    if not changed:
        print("لم يتم العثور على الاسم القديم — يمكن يكون اتغيّر قبل كده.")
        return 0

    print(f"تم. الاسم الجديد: {new}")
    print("لو الاسم اتغيّر تاني، غيّر قيمة OLD في أعلى الملف ده للاسم الحالي.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
