#!/usr/bin/env bash
# بکاپ خودکار رویدادبان: دیتابیس و فایل‌های بارگذاری‌شده (عکس و موسیقی).
# cron هر شب اجرا می‌کند؛ بکاپ‌های قدیمی‌تر از KEEP_DAYS روز پاک می‌شوند.
# اگر RCLONE_REMOTE تنظیم شود (مثلاً "arvan:roydadban-backups")، بکاپ‌ها به فضای ابری بیرون از سرور هم کپی می‌شوند.
set -euo pipefail

APP_DIR="${APP_DIR:-/root/hoonarban}"
BACKUP_DIR="${BACKUP_DIR:-/root/backups/hoonarban}"
KEEP_DAYS="${KEEP_DAYS:-14}"
STAMP="$(date +%F-%H%M)"

mkdir -p "$BACKUP_DIR"
cd "$APP_DIR"

DB_URL="$(grep '^DATABASE_URL' .env | cut -d= -f2- | tr -d '"')"
eval "$(python3 -c "
from urllib.parse import urlparse, unquote
import sys, shlex
u = urlparse(sys.argv[1])
print('DB_HOST=' + shlex.quote(u.hostname), 'DB_PORT=' + str(u.port or 3306),
      'DB_USER=' + shlex.quote(unquote(u.username)), 'DB_PASS=' + shlex.quote(unquote(u.password)),
      'DB_NAME=' + shlex.quote(u.path[1:]))
" "$DB_URL")"

# --single-transaction: بکاپ سازگار بدون قفل کردن جدول‌ها؛ --no-tablespaces: بدون نیاز به دسترسی PROCESS
DB_FILE="$BACKUP_DIR/db-$STAMP.sql.gz"
MYSQL_PWD="$DB_PASS" mysqldump --single-transaction --no-tablespaces -h"$DB_HOST" -P"$DB_PORT" -u"$DB_USER" "$DB_NAME" | gzip > "$DB_FILE"
gzip -t "$DB_FILE"

if [ -d uploads ]; then
  tar -czf "$BACKUP_DIR/uploads-$STAMP.tar.gz" uploads
fi

find "$BACKUP_DIR" -maxdepth 1 -type f \( -name 'db-*.sql.gz' -o -name 'uploads-*.tar.gz' \) -mtime +"$KEEP_DAYS" -delete

if [ -n "${RCLONE_REMOTE:-}" ] && command -v rclone >/dev/null 2>&1; then
  rclone copy "$BACKUP_DIR" "$RCLONE_REMOTE" --include 'db-*.sql.gz' --include 'uploads-*.tar.gz'
fi

echo "[$(date '+%F %T')] backup ok: $(du -h "$DB_FILE" | cut -f1) $DB_FILE"
