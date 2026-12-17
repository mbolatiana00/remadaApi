import "dotenv/config"


function required(name: string): string {
    const value = process.env[name];
    if (!value) throw new Error(`Variable d'environnement manquante : ${name}`);
    return value;
  }
  
  function num(name: string, fallback: number): number {
    const raw = process.env[name];
    if (raw === undefined || raw === "") return fallback;
    const n = Number(raw);
    if (Number.isNaN(n)) throw new Error(`Variable ${name} invalide : nombre attendu`);
    return n;
  }

export const env = {
nodeEnv : process.env.NODE_ENV ?? "development",
appName : process.env.APP_NAME ?? "ReMada",
databaseUrl : process.env.DATABASE_URL,
port : Number(process.env.PORT ?? 4000),

jwtAccessSecret : process.env.JWT_ACCESS_SECRET ,
jwtAccessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN ?? "15m",
refreshTokenTtlDays: num("REFRESH_TOKEN_TTL_DAYS", 30),

otpLength : Number(process.env.OTP_LENGTH ?? 6),
otpTtlMinutes : Number(process.env.OTP_TTL_MINUTES ?? 10),
otpMaxAttempts : Number(process.env.OTP_MAX_ATTEMPTS ?? 5),
otpResendCooldownSeconds : Number(process.env.OTP_RESEND_COOLDOWN_SECONDS ?? 60),

smtp: {
    host : process.env.MAIL_HOST ,
    port : Number(process.env.MAIL_PORT ?? 587),
    username : process.env.MAIL_USERNAME ,
    password : process.env.MAIL_PASSWORD ,
    secure : process.env.SMTP_SECURE  === "true",
    encryption : process.env.MAIL_ENCRYPTION ?? "tls",
    fromAddress : process.env.MAIL_FROM_ADDRESS ,
    fromName : process.env.MAIL_FROM_NAME ?? "ReMada"
},

loginAlertEmail : process.env.LOGIN_ALERT_EMAIL === "true" ? true : false,
}as const 