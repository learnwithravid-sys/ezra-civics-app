# 📱 מדריך דיפלוי מהטלפון — עזרא v4.1

## מה יש לך

קובץ `ezra-repo-v4.1.tar.gz` שמכיל:
- ✅ אפליקציית Next.js מלאה ומוכנה
- ✅ 11 אווטרים (8 Hipstory + 3 placeholders)
- ✅ API route עם system prompt, rate limiting, והגנת prompt injection
- ✅ תיעוד מלא: README, project_index, Blueprint, Tech Debt, Security
- ✅ .gitignore, .env.example, CONTRIBUTING.md

## הצעדים (מהטלפון)

---

### צעד 1: צור חשבון GitHub (אם אין לך)

1. פתח בדפדפן: **github.com**
2. לחץ **Sign up**
3. הזן אימייל, סיסמה, ושם משתמש
4. אשר את האימייל

⏱️ ~3 דקות

---

### צעד 2: צור Repository חדש

1. בגיטהאב, לחץ על **+** בפינה הימנית עליונה
2. בחר **New repository**
3. שם: `ezra-ai-tutor`
4. תיאור: `AI civics tutor for Israeli Bagrut exam`
5. סמן **Private** (פרטי)
6. **אל תסמן** "Add README" — כבר יש לנו
7. לחץ **Create repository**

⏱️ ~1 דקה

---

### צעד 3: צור חשבון Vercel

1. פתח: **vercel.com**
2. לחץ **Sign Up**
3. בחר **Continue with GitHub**
4. אשר את החיבור

⏱️ ~2 דקות

---

### צעד 4: קבל מפתח API של Anthropic

1. פתח: **console.anthropic.com**
2. צור חשבון (צריך כרטיס אשראי — יש $5 קרדיט חינמי)
3. לך ל **API Keys**
4. לחץ **Create Key**
5. העתק את המפתח (מתחיל ב-`sk-ant-...`)
6. **שמור אותו — לא תוכל לראות אותו שוב!**

⏱️ ~5 דקות

---

### צעד 5: העלה את הקוד (מהמחשב)

זה הצעד היחיד שעדיף לעשות ממחשב.
אם אין מחשב — אפשר להשתמש ב-GitHub Codespaces (חינמי).

**אופציה א: ממחשב**
```bash
# פתח את הקובץ
tar -xzf ezra-repo-v4.1.tar.gz
cd ezra-repo

# אתחל Git
git init
git add .
git commit -m "feat: initial Ezra v4.1 production setup"

# חבר ל-GitHub (החלף YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/ezra-ai-tutor.git
git branch -M main
git push -u origin main
```

**אופציה ב: מ-GitHub Codespaces (מהטלפון!)**
1. בריפו שיצרת בגיטהאב, לחץ **Code** → **Codespaces** → **Create codespace**
2. זה יפתח עורך קוד בדפדפן
3. העלה את `ezra-repo-v4.1.tar.gz` לתוך ה-codespace
4. בטרמינל:
```bash
tar -xzf ezra-repo-v4.1.tar.gz
mv ezra-repo/* .
rm -rf ezra-repo ezra-repo-v4.1.tar.gz
git add .
git commit -m "feat: initial Ezra v4.1 production setup"
git push
```

---

### צעד 6: דיפלוי ב-Vercel

1. פתח: **vercel.com/new**
2. בחר **Import Git Repository**
3. בחר את `ezra-ai-tutor`
4. ב-**Framework Preset** ודא שכתוב **Next.js**
5. לחץ על **Environment Variables**
6. הוסף:
   - **Key:** `ANTHROPIC_API_KEY`
   - **Value:** הדבק את המפתח מצעד 4
7. לחץ **Deploy**

⏱️ ~3 דקות (הבנייה לוקחת כדקה)

---

### צעד 7: בדוק!

Vercel ייתן לך כתובת כמו:
`https://ezra-ai-tutor-xxx.vercel.app`

פתח אותה בטלפון ובדוק:
- [ ] דף נטען עם הודעת ברכה של עזרא
- [ ] 5 כפתורי תפריט מופיעים
- [ ] לחיצה על כפתור שולחת הודעה
- [ ] שליחת הודעה חופשית מקבלת תשובה מ-AI
- [ ] RTL תקין — טקסט מיושר לימין

---

## 🎉 סיום

אם הכל עובד — יש לך אפליקציית AI חיה באינטרנט!

השלב הבא: קנה דומיין (למשל ezra.co.il) וחבר אותו ב-Vercel → Settings → Domains.
