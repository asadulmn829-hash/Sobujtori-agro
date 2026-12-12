সবুজতরী এগ্রো — বিনামূল্যের ওয়েবসাইট স্টার্টার

ফাইল:
- index.html: গ্রাহকদের ওয়েবসাইট
- style.css: ডিজাইন
- app.js: পণ্য প্রদর্শন
- admin.html/admin.js: স্থানীয় ডেমো অ্যাডমিন
- FIREBASE-SETUP-BN.txt: মোবাইল-নিয়ন্ত্রিত অনলাইন অ্যাডমিন চালুর পরবর্তী নির্দেশনা

প্রকাশ:
1. GitHub-এ একটি Public repository তৈরি করুন, নাম: sobujtori-agro
2. এই ZIP-এর সব ফাইল repository-র root-এ upload করুন।
3. Settings > Pages > Deploy from a branch > main > /(root) > Save.
4. প্রকাশিত URL হবে https://আপনার-ইউজারনেম.github.io/sobujtori-agro/

সতর্কতা:
বর্তমান admin.html শুধু ডেমো। localStorage-এ ডেটা রাখে, তাই এক ফোনে যোগ করা পণ্য অন্য ফোনে বা পাবলিক সাইটে সিঙ্ক হবে না। বাস্তব অনলাইন পণ্য, অর্ডার, বিক্রির হিসাব ও নিরাপদ অ্যাডমিনের জন্য Firebase Authentication + Firestore এবং Security Rules যোগ করতে হবে। ফাইলটি এখনই ব্যবসার লাইভ অর্ডার/স্টক ব্যবস্থাপনায় ব্যবহার করবেন না।
