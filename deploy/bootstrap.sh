set -eu
install -d -m 755 /srv/chriszelvora/releases/20260923-01 /var/www/chriszelvora-acme
install -d -m 700 /srv/chriszelvora/backups
sha256sum /etc/nginx/conf.d/ericmavora.conf /etc/nginx/conf.d/janizorvex.conf > /srv/chriszelvora/backups/other-sites.before.sha256
test ! -e /etc/nginx/conf.d/chriszelvora.conf
tar -xzf /tmp/chriszelvora-20260923.tar.gz -C /srv/chriszelvora/releases/20260923-01
find /srv/chriszelvora/releases/20260923-01 -type d -exec chmod 755 {} +
find /srv/chriszelvora/releases/20260923-01 -type f -exec chmod 644 {} +
ln -s /srv/chriszelvora/releases/20260923-01 /srv/chriszelvora/current
install -m 644 /tmp/chriszelvora-bootstrap.conf /etc/nginx/conf.d/chriszelvora.conf
nginx -t
systemctl reload nginx
curl -fsS -H 'Host: chriszelvora.com' http://127.0.0.1/ -o /dev/null
sha256sum -c /srv/chriszelvora/backups/other-sites.before.sha256
