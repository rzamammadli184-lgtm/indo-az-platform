import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { sendOtpEmail } from './mailer.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'indo_az_secret_jwt_key_2026_super_secure';

// Middleware
app.use(cors());
app.use(express.json());

// Persistent database storage
const DB_FILE = path.join(__dirname, 'data', 'users.json');

function ensureDb() {
  const dir = path.dirname(DB_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify([], null, 2));
  }
}

function getUsers() {
  ensureDb();
  try {
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data || '[]');
  } catch {
    return [];
  }
}

function saveUsers(users) {
  ensureDb();
  fs.writeFileSync(DB_FILE, JSON.stringify(users, null, 2));
}

// In-memory OTP storage: email -> { otp, fullName, passwordHash, expiresAt }
const pendingOtps = new Map();

// Generate secure 6-digit random code
function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// ==========================================
// 1. REGISTER / SEND OTP TO EMAIL
// ==========================================
app.post(['/api/auth/register', '/api/auth/send-otp'], async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    if (!email) {
      return res.status(400).json({ 
        success: false, 
        message: 'E-poçt (Gmail) ünvanını daxil edin.' 
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      return res.status(400).json({ 
        success: false, 
        message: 'Düzgün e-poçt ünvanı daxil edin.' 
      });
    }

    const users = getUsers();
    const existing = users.find(u => u.email === cleanEmail);

    const displayName = (fullName && fullName.trim()) || existing?.fullName || cleanEmail.split('@')[0];

    let passwordHash = null;
    if (password && password.length >= 6) {
      const salt = await bcrypt.genSalt(10);
      passwordHash = await bcrypt.hash(password, salt);
    }

    // Generate 6-digit OTP
    const otp = generateOtp();
    const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes

    // Store in pending registration/login map
    pendingOtps.set(cleanEmail, {
      fullName: displayName,
      email: cleanEmail,
      passwordHash,
      otp,
      expiresAt,
      lastSentAt: Date.now()
    });

    // Send OTP via Gmail SMTP from security.indo.az@gmail.com
    const mailResult = await sendOtpEmail(cleanEmail, otp, displayName);

    res.json({
      success: true,
      email: cleanEmail,
      message: mailResult?.success
        ? 'Təsdiqləmə kodu e-poçt ünvanınıza göndərildi.'
        : 'Təsdiqləmə kodu yaradıldı (SMTP xəbərdarlığı üçün server loqlarına baxın).'
    });
  } catch (error) {
    console.error('Register/OTP error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Təsdiqləmə kodu göndərilərkən xəta baş verdi. Yenidən cəhd edin.' 
    });
  }
});

// ==========================================
// 2. VERIFY OTP: Complete Registration / Login
// ==========================================
app.post('/api/auth/verify-otp', async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ 
        success: false, 
        message: 'E-poçt və təsdiqləmə kodu tələb olunur.' 
      });
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanOtp = otp.toString().trim();

    const pending = pendingOtps.get(cleanEmail);

    if (!pending) {
      return res.status(400).json({ 
        success: false, 
        message: 'Təsdiqləmə sorğusu tapılmadı və ya müddəti bitib. Kodu yenidən göndərin.' 
      });
    }

    if (Date.now() > pending.expiresAt) {
      pendingOtps.delete(cleanEmail);
      return res.status(400).json({ 
        success: false, 
        message: 'Təsdiqləmə kodunun vaxtı bitib. Zəhmət olmasa yeni kod tələb edin.' 
      });
    }

    if (pending.otp !== cleanOtp) {
      return res.status(400).json({ 
        success: false, 
        message: 'Daxil etdiyiniz təsdiqləmə kodu yalnışdır.' 
      });
    }

    // OTP verified successfully -> Create or load permanent user record
    const users = getUsers();
    let user = users.find(u => u.email === cleanEmail);

    if (!user) {
      user = {
        id: 'usr_' + Date.now(),
        fullName: pending.fullName || cleanEmail.split('@')[0],
        email: cleanEmail,
        passwordHash: pending.passwordHash || null,
        avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(pending.fullName || cleanEmail)}`,
        role: 'donor',
        verified: true,
        provider: 'email_otp',
        createdAt: new Date().toISOString(),
        donationsCount: 0,
        totalDonated: 0
      };
      users.push(user);
    } else {
      user.verified = true;
      if (pending.fullName && (!user.fullName || user.fullName === user.email.split('@')[0])) {
        user.fullName = pending.fullName;
      }
    }
    saveUsers(users);

    // Clean up OTP from memory
    pendingOtps.delete(cleanEmail);

    // Create JWT Token
    const token = jwt.sign(
      { id: user.id, email: user.email, fullName: user.fullName },
      JWT_SECRET,
      { expiresIn: '30d' }
    );

    const { passwordHash: _, ...userSafe } = user;

    res.json({
      success: true,
      user: userSafe,
      token,
      message: 'Təsdiqləmə uğurla tamamlandı!'
    });
  } catch (error) {
    console.error('Verify OTP error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Təsdiqləmə zamanı xəta baş verdi.' 
    });
  }
});

// ==========================================
// 3. RESEND OTP
// ==========================================
app.post('/api/auth/resend-otp', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, message: 'E-poçt tələb olunur.' });
    }

    const cleanEmail = email.trim().toLowerCase();
    const pending = pendingOtps.get(cleanEmail);

    if (!pending) {
      return res.status(400).json({ 
        success: false, 
        message: 'Aktiv qeydiyyat sorğusu tapılmadı. Qeydiyyat səhifəsinə qayıdın.' 
      });
    }

    // Check cooldown (60s)
    const timeSinceLast = Date.now() - (pending.lastSentAt || 0);
    if (timeSinceLast < 60000) {
      const waitSec = Math.ceil((60000 - timeSinceLast) / 1000);
      return res.status(429).json({
        success: false,
        message: `Zəhmət olmasa ${waitSec} saniyə gözləyin.`
      });
    }

    // Generate new OTP
    const newOtp = generateOtp();
    pending.otp = newOtp;
    pending.expiresAt = Date.now() + 5 * 60 * 1000;
    pending.lastSentAt = Date.now();
    pendingOtps.set(cleanEmail, pending);

    const mailResult = await sendOtpEmail(cleanEmail, newOtp, pending.fullName);

    res.json({
      success: true,
      message: mailResult?.success
        ? 'Yeni təsdiqləmə kodu e-poçtunuza göndərildi.'
        : 'Yeni təsdiqləmə kodu yaradıldı.'
    });
  } catch (error) {
    console.error('Resend OTP error:', error);
    res.status(500).json({ success: false, message: 'Kodu yenidən göndərmək mümkün olmadı.' });
  }
});

// ==========================================
// 4. LOGIN: Email + Password
// ==========================================
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'E-poçt və şifrəni daxil edin.' 
      });
    }

    const cleanEmail = email.trim().toLowerCase();
    const users = getUsers();
    const user = users.find(u => u.email === cleanEmail);

    if (!user) {
      return res.status(401).json({ 
        success: false, 
        message: 'Bu e-poçt ünvanı ilə qeydiyyatlı istifadəçi tapılmadı.' 
      });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash || '');
    if (!isMatch) {
      return res.status(401).json({ 
        success: false, 
        message: 'Şifrə yalnışdır. Yenidən cəhd edin.' 
      });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, fullName: user.fullName },
      JWT_SECRET,
      { expiresIn: '30d' }
    );

    const { passwordHash: _, ...userSafe } = user;

    res.json({
      success: true,
      user: userSafe,
      token,
      message: 'Uğurla daxil oldunuz!'
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Giriş zamanı xəta baş verdi.' });
  }
});

// ==========================================
// 5. GOOGLE OAUTH SIGN-IN / SIGN-UP
// ==========================================
app.post('/api/auth/google', async (req, res) => {
  try {
    const { email, fullName, avatar, googleId } = req.body;

    if (!email) {
      return res.status(400).json({ 
        success: false, 
        message: 'Google hesab məlumatları natamamdır.' 
      });
    }

    const cleanEmail = email.trim().toLowerCase();
    const users = getUsers();
    let user = users.find(u => u.email === cleanEmail);

    const isSecurityAdmin = cleanEmail === 'security.indo.az@gmail.com';

    if (!user) {
      // Create new user automatically from Google OAuth
      user = {
        id: isSecurityAdmin ? 'usr_admin_security' : ('usr_goog_' + Date.now()),
        fullName: isSecurityAdmin ? 'İndo.az Təhlükəsizlik və İanə' : (fullName || cleanEmail.split('@')[0]),
        email: cleanEmail,
        googleId: googleId || 'g_' + Date.now(),
        avatar: avatar || (isSecurityAdmin ? 'https://api.dicebear.com/7.x/identicon/svg?seed=security.indo.az' : `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(fullName || cleanEmail)}`),
        role: isSecurityAdmin ? 'security_admin' : 'donor',
        verified: true,
        provider: 'google',
        createdAt: new Date().toISOString(),
        donationsCount: 0,
        totalDonated: 0
      };
      users.push(user);
      saveUsers(users);
    } else {
      user.verified = true;
      if (isSecurityAdmin) user.role = 'security_admin';
      if (avatar) user.avatar = avatar;
      if (fullName) user.fullName = fullName;
      saveUsers(users);
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, fullName: user.fullName },
      JWT_SECRET,
      { expiresIn: '30d' }
    );

    const { passwordHash: _, ...userSafe } = user;

    res.json({
      success: true,
      user: userSafe,
      token,
      message: 'Google ilə uğurla daxil oldunuz!'
    });
  } catch (error) {
    console.error('Google auth error:', error);
    res.status(500).json({ success: false, message: 'Google ilə giriş xətası.' });
  }
});

// ==========================================
// 6. ME: Current Authenticated User
// ==========================================
app.get('/api/auth/me', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'Giriş edilməyib.' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const users = getUsers();
    const user = users.find(u => u.id === decoded.id || u.email === decoded.email);

    if (!user) {
      return res.status(404).json({ success: false, message: 'İstifadəçi tapılmadı.' });
    }

    const { passwordHash: _, ...userSafe } = user;
    res.json({ success: true, user: userSafe });
  } catch {
    res.status(401).json({ success: false, message: 'Token etibarsızdır və ya vaxtı bitib.' });
  }
});

// ==========================================
// 7. HEALTH CHECK & GMAIL STATUS
// ==========================================
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    gmailConfigured: !!(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD),
    gmailUser: process.env.GMAIL_USER ? process.env.GMAIL_USER.replace(/(.{3})(.*)(@.*)/, '$1***$3') : null
  });
});

app.listen(PORT, () => {
  console.log(`🚀 [BACKEND] indo.az Auth Server http://localhost:${PORT} portunda aktivdir`);
  console.log(`📧 [GMAIL] Status: ${process.env.GMAIL_USER ? 'Təyin edilib (' + process.env.GMAIL_USER + ')' : 'Konfiqurasiya gözlənilir (Test rejimində konsola yazılacaq)'}`);
});
