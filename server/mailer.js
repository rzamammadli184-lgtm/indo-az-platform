import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

// Create transporter
const createTransporter = () => {
  const user = process.env.GMAIL_USER ? process.env.GMAIL_USER.trim() : null;
  const pass = (process.env.GMAIL_APP_PASSWORD || process.env.GMAIL_PASS || '').trim();

  if (!user || !pass) {
    console.log('⚠️ [MAILER] GMAIL_USER və ya GMAIL_APP_PASSWORD .env faylında təyin edilməyib.');
    console.log('💡 [MAILER] Test rejimində OTP konsolda çap ediləcək.');
    return null;
  }

  return nodemailer.createTransport({
    service: 'gmail',
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user,
      pass,
    },
    tls: {
      rejectUnauthorized: false
    }
  });
};

/**
 * Send 6-digit OTP verification email with authentic Indo.az branding
 */
export async function sendOtpEmail(email, otp, fullName = 'Dəyərli İstifadəçi') {
  const transporter = createTransporter();

  const htmlContent = `
    <!DOCTYPE html>
    <html lang="az">
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #071E18; margin: 0; padding: 20px; color: #ffffff; }
        .container { max-width: 520px; margin: 0 auto; background: #0B2820; border: 1px solid rgba(94, 205, 175, 0.2); border-radius: 24px; padding: 36px; box-shadow: 0 20px 40px rgba(0,0,0,0.4); }
        .logo-box { text-align: center; margin-bottom: 24px; }
        .logo-text { font-size: 28px; font-weight: 800; color: #5ECDAF; letter-spacing: 1px; }
        .sub-text { font-size: 13px; color: #A3C7BD; margin-top: 4px; }
        .divider { height: 1px; background: rgba(255,255,255,0.1); margin: 24px 0; }
        h2 { font-size: 22px; font-weight: 700; color: #ffffff; margin-bottom: 12px; text-align: center; }
        p { font-size: 14px; line-height: 1.6; color: #D1E5E0; margin: 8px 0; }
        .otp-box { background: rgba(94, 205, 175, 0.12); border: 2px dashed #5ECDAF; border-radius: 16px; padding: 20px; text-align: center; margin: 28px 0; }
        .otp-code { font-size: 38px; font-weight: 900; letter-spacing: 10px; color: #E88560; font-family: monospace; }
        .expiry { font-size: 12px; color: #A3C7BD; margin-top: 8px; }
        .notice { font-size: 12px; color: #8FAEA6; background: rgba(255,255,255,0.04); padding: 14px; border-radius: 12px; line-height: 1.5; margin-top: 20px; }
        .footer { text-align: center; font-size: 11px; color: #6E8C84; margin-top: 28px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="logo-box">
          <div class="logo-text">indo.az</div>
          <div class="sub-text">Şəffaf Xeyriyyə və Sosial Dəstək Platforması</div>
        </div>
        <div class="divider"></div>
        <h2>Təsdiqləmə Kodu</h2>
        <p>Salam, <strong>${fullName}</strong>,</p>
        <p>indo.az platformasında qeydiyyatdan keçmək üçün təsdiqləmə kodunuz hazırdır:</p>
        
        <div class="otp-box">
          <div class="otp-code">${otp}</div>
          <div class="expiry">Bu kod <strong>5 dəqiqə</strong> ərzində etibarlıdır.</div>
        </div>

        <div class="notice">
          🔒 <strong>Təhlükəsizlik xəbərdarlığı:</strong> Bu kodu heç kimlə, o cümlədən indo.az əməkdaşları ilə bölüşməyin. Əgər bu müraciəti siz etməmisinizsə, zəhmət olmasa bu məktubu nəzərə almayın.
        </div>

        <div class="footer">
          © 2026 indo.az • «İnkişafa doğru» İctimai Birliyi<br>
          Bakı şəhəri, Mehdi Mehdizadə küç. 27 • Qaynar xətt: +994 50 541 80 49
        </div>
      </div>
    </body>
    </html>
  `;

  if (!transporter) {
    console.log(`\n======================================================`);
    console.log(`📩 [OTP SİMULYASİYASI] ${email} üçün kod: [ ${otp} ]`);
    console.log(`======================================================\n`);
    return {
      success: true,
      simulated: true,
      message: 'Gmail konfiqurasiyası gözlənilir, OTP konsola göndərildi.'
    };
  }

  try {
    const info = await transporter.sendMail({
      from: `"indo.az Təsdiqləmə" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: `indo.az • Qeydiyyat təsdiqləmə kodu: ${otp}`,
      html: htmlContent,
    });

    console.log(`✅ [MAILER] OTP uğurla göndərildi: ${email} (MessageId: ${info.messageId})`);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ [MAILER] Göndərmə xətası:', error.message);
    // Even if remote SMTP fails during dev, let the developer proceed with logged OTP
    console.log(`⚠️ [FALLBACK] ${email} üçün ehtiyat OTP: [ ${otp} ]`);
    return { success: false, error: error.message, fallbackOtp: otp };
  }
}
