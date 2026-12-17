تطبيق 学汉语 — تعلّم الصينية (أندرويد + آيفون)
برمجة وتصميم الدكتور عثمان محمد الشقيفي
=========================================

■ أندرويد (ملف APK):
1) ثبّت Android Studio على الكمبيوتر.
2) File > Open واختر المجلد: android
3) انتظر انتهاء مزامنة Gradle (يحتاج إنترنت أول مرة).
4) Build > Build App Bundle(s) / APK(s) > Build APK(s)
5) الملف يطلع في: android/app/build/outputs/apk/debug/app-debug.apk — انقله لجوالك وثبّته.
   للنشر في Google Play: Build > Generate Signed App Bundle.

■ آيفون:
1) تحتاج جهاز ماك عليه Xcode.
2) افتح الملف: ios/App/App.xcodeproj
3) من Signing & Capabilities اختر حسابك (Apple ID).
4) وصّل الآيفون واضغط ▶ Run. للنشر في App Store تحتاج حساب مطوّر Apple (99$ سنويًا).

■ ملاحظات:
- النطق الصيني يستخدم صوت الجوال: ثبّت الصوت الصيني من إعدادات "تحويل النص إلى كلام".
- المايك في أندرويد يحتاج خدمة Google للتعرّف على الكلام (قد تحتاج VPN داخل الصين).
- ملفات التطبيق نفسها داخل المجلد www. لو عدّلتها: انسخها إلى
  android/app/src/main/assets/public  و  ios/App/App/public
  (أو شغّل: npx cap sync إن كان Node.js مثبتًا).
