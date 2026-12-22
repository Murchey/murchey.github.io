#!/usr/bin/env bash
set -euo pipefail
cd /home/ubuntu/murchey-blog
if [[ ${1:-} == --update ]]; then
  git pull --ff-only origin main
fi
# Keep upstream versions and integrity hashes; only change download origins.
lock_backup=$(mktemp)
cp package-lock.json "$lock_backup"
restore_lock() { cp "$lock_backup" package-lock.json; rm -f "$lock_backup"; }
trap restore_lock EXIT
python3 - <<'PY'
import json
p='package-lock.json'
data=json.load(open(p))
for package in data.get('packages',{}).values():
    url=package.get('resolved','')
    for prefix in ('https://registry.npmmirror.com/', 'https://registry.npmjs.org/'):
        if url.startswith(prefix):
            package['resolved']='https://mirrors.cloud.tencent.com/npm/'+url[len(prefix):]
            break
with open(p,'w') as f:
    json.dump(data,f,indent=2)
    f.write('\n')
PY
npm ci --registry=https://mirrors.cloud.tencent.com/npm/ --replace-registry-host=npmjs --cache=/home/ubuntu/.npm-tencent --no-audit --no-fund
npm run build
restore_lock
trap - EXIT
release="$(date +%Y%m%d-%H%M%S)-$(git rev-parse --short HEAD)"
target=/var/www/murchey-blog/releases/$release
sudo install -d -m 755 "$target"
sudo cp -a dist/. "$target/"
sudo chown -R root:root "$target"
sudo chmod -R a+rX "$target"
sudo ln -s "$target" /var/www/murchey-blog/current.new
sudo mv -Tf /var/www/murchey-blog/current.new /var/www/murchey-blog/current
printf 'Deployed %s\n' "$target"
