# رفع نسخة الاختبار إلى GitHub Pages

هذه نسخة مستقلة لاختبار استضافة GoldHEN v2.4b19 على GitHub Pages. صُممت بواجهة وهوية Viper باستخدام الشعار والبنر المتحركين اللذين زودني بهما صاحب الحساب TryKnowMe، مع روابط حساباته. راجع `CREDITS.md` لتفاصيل النسب والحقوق، و`LICENSE` لترخيص كود المستضيف.

## الخطوات

1. أنشئ مستودع GitHub جديدًا وفارغًا.
2. ارفع **محتويات هذا المجلد مباشرةً** إلى جذر المستودع، بحيث يظهر `index.html` بجانب مجلدي `js` و`src` و`assets`.
3. من **Settings → Pages** اختر **Deploy from a branch**، ثم الفرع `main` والمجلد `/(root)`، واحفظ. راجع [توثيق GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
4. بعد اكتمال النشر، افتح رابط Pages على PS4.

## تحديد سبب رسالة PS4

- افتح `https://USERNAME.github.io/REPOSITORY/check.html`. ظهور صفحة الفحص البسيطة يؤكد أن صفحة الموقع تصل من PS4.
- افتح بعدها `https://USERNAME.github.io/REPOSITORY/diagnostics.html`. تعرض الصفحة نتيجة تحميل ملفات المستضيف والحمولة ولا تنفّذ الحمولة.
- جرّب رابط الجذر `/REPOSITORY/` لواجهة Viper وتشغيل المستضيف.

استبدل `USERNAME` و`REPOSITORY` ببيانات مستودعك. ارفع محتويات المجلد، وليس المجلد الأب كاملًا. المستودع المنشور سيكون عامًا.

## معلومات التوافق

- إصدار GoldHEN: v2.4b19. الحمولة المضمنة هي `src/ps4/payload.bin` وبصمتها SHA-256 تطابق الملف الذي أرسلته.
- المستضيف يعلن دعم الإصدارات 9.00–14.04 ويختار مسار البرنامج الثابت تلقائيًا.
- على 14.04، PS4 Pro غير مدعوم حاليًا؛ خيارات Fat وSlim متاحة.
- لم يُتحقق من التشغيل على جهاز PS4 فعلي. صفحات الفحص تتحقق من وصول الملفات فقط.

مصدر المستضيف: https://github.com/X-F1REBALL-X/ps4-jb (AGPL-3.0). GoldHEN من SiSTRo. حقوق التصميم والأعمال الرسومية لهوية Viper منسوبة إلى TryKnowMe؛ انظر `CREDITS.md` ولا تنسب كود المستضيف أو GoldHEN إليه.
