/**
 * Kayan Digital Platform - Independent Alerting Layer
 * Supports Telegram Bot & Webhook notifications with rate-limiting, deduplication,
 * and non-blocking asynchronous execution.
 */

interface AlertPayload {
  level: 'INFO' | 'WARNING' | 'CRITICAL';
  title: string;
  message: string;
  timestamp: string;
}

class AlertManager {
  private lastAlertTimes: Map<string, number> = new Map();
  private cooldownMs: number = 60 * 1000; // 1 minute rate limit per alert type
  private failedQueue: AlertPayload[] = [];

  constructor() {}

  public async sendAlert(level: 'INFO' | 'WARNING' | 'CRITICAL', title: string, message: string): Promise<boolean> {
    const now = Date.now();
    const key = `${level}:${title}`;
    const lastSent = this.lastAlertTimes.get(key) || 0;

    // Rate limiting & deduplication
    if (now - lastSent < this.cooldownMs) {
      console.warn(`[AlertManager] Rate-limited alert suppressed: ${title}`);
      return false;
    }

    this.lastAlertTimes.set(key, now);

    const payload: AlertPayload = {
      level,
      title,
      message: this.sanitizeMessage(message),
      timestamp: new Date().toISOString()
    };

    // Asynchronous non-blocking dispatch
    this.dispatchNotification(payload).catch(err => {
      console.error('[AlertManager] Failed to dispatch notification asynchronously:', err);
      this.failedQueue.push(payload);
    });

    return true;
  }

  private sanitizeMessage(msg: string): string {
    // Strip tokens, passwords, secrets, or sensitive headers
    return msg
      .replace(/password[s]?[:=]\s*[^\s]+/gi, 'password=[REDACTED]')
      .replace(/token[s]?[:=]\s*[^\s]+/gi, 'token=[REDACTED]')
      .replace(/secret[s]?[:=]\s*[^\s]+/gi, 'secret=[REDACTED]')
      .replace(/bearer\s+[a-zA-Z0-9\._-]+/gi, 'Bearer [REDACTED]');
  }

  private async dispatchNotification(payload: AlertPayload): Promise<void> {
    const webhookUrl = process.env.KAYAN_ALERT_WEBHOOK_URL;
    const telegramToken = process.env.KAYAN_TELEGRAM_BOT_TOKEN;
    const telegramChatId = process.env.KAYAN_TELEGRAM_CHAT_ID;

    const formattedText = `🚨 [KAYAN ALERT - ${payload.level}]\n*${payload.title}*\n${payload.message}\n⏱ ${payload.timestamp}`;

    if (webhookUrl) {
      try {
        const res = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: formattedText, ...payload })
        });
        if (!res.ok) {
          throw new Error(`Webhook responded with status ${res.status}`);
        }
        return;
      } catch (err) {
        console.error('[AlertManager] Webhook delivery failed:', err);
      }
    }

    if (telegramToken && telegramChatId) {
      try {
        const tgUrl = `https://api.telegram.org/bot${telegramToken}/sendMessage`;
        const res = await fetch(tgUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: telegramChatId, text: formattedText, parse_mode: 'Markdown' })
        });
        if (!res.ok) {
          throw new Error(`Telegram API responded with status ${res.status}`);
        }
        return;
      } catch (err) {
        console.error('[AlertManager] Telegram delivery failed:', err);
      }
    }

    // Fallback: simulated or unconfigured channel log
    if (!webhookUrl && !telegramToken) {
      console.log(`[AlertManager Mock Dispatch] Level: ${payload.level} | Title: ${payload.title} | Msg: ${payload.message}`);
    }
  }

  public getFailedQueueCount(): number {
    return this.failedQueue.length;
  }
}

export const alertManager = new AlertManager();
