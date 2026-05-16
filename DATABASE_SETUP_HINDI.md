# 🗄️ Database Setup Guide (Hindi)

## Neon Database Setup (Sabse Aasan - FREE)

### Step 1: Account Banao (2 minute)

1. **Browser mein jao:** https://neon.tech
2. **Sign up karo** - Google account se sign in kar sakte ho
3. **"Create a project" button** click karo

### Step 2: Project Setup

1. **Project name:** Kuch bhi naam do (jaise: "gtechno-db")
2. **Region:** "US East (Ohio)" select karo (ya jo aapke paas hai)
3. **"Create project" click karo**

### Step 3: Connection String Copy Karo

1. Project ban jane ke baad, aapko **"Connection string"** dikhega
2. Ye kuch aisa dikhega:
   ```
   postgresql://username:password@ep-xxx-xxx.us-east-2.aws.neon.tech/neondb?sslmode=require
   ```
3. **Copy button** click karke ye string copy karo

### Step 4: .env File Banao

1. Apne project folder mein jao
2. Naya file banao naam: `.env`
3. Usme ye paste karo:
   ```env
   DATABASE_URL=yaha-apna-connection-string-paste-karo
   ```

**Example:**
```env
DATABASE_URL=postgresql://naved:abc123xyz@ep-cool-sun-123456.us-east-2.aws.neon.tech/neondb?sslmode=require
```

### Step 5: Database Table Banao

Terminal mein ye command run karo:
```bash
npm run db:push
```

Ye aapke database mein `contact_queries` table bana dega.

---

## ✅ Ho Gaya!

Ab aapka database ready hai. Next step: Netlify par deploy karna!

---

## 🔄 Alternative: Supabase (Agar Neon pasand nahi aaya)

### Supabase Setup:

1. https://supabase.com par jao
2. Sign up karo
3. "New project" click karo
4. Project details bharo:
   - Name: gtechno-db
   - Database Password: Koi strong password (yaad rakhna!)
   - Region: Choose karo
5. Project ban jane ke baad:
   - Settings → Database → Connection string
   - **"Connection pooling"** wala string copy karo (ye better hai)
6. `.env` file mein paste karo

---

## ❓ Problems?

### "Connection failed" error aa raha hai?
- Check karo connection string sahi copy hua hai
- Koi extra space to nahi hai?
- Password mein special characters hai to URL encode karna padega

### "Permission denied" error?
- Database password check karo
- Connection string mein username/password sahi hai?

---

## 📞 Help Chahiye?

Agar koi problem aa rahi hai to mujhe batao:
- Kya error message aa raha hai?
- Konsa database use kar rahe ho (Neon/Supabase)?
- Screenshot share kar sakte ho?

Main help karunga! 😊
