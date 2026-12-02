#!/usr/bin/env bash
# Runs Lighthouse (mobile, default throttling) against a running server.
# Usage: bash scripts/lighthouse.sh <label> [base-url]
# Writes JSON reports to ./perf/<label>-<page>.json and prints a summary.
set -u
label=${1:-run}
base=${2:-http://localhost:3000}
mkdir -p perf
export CHROME_PATH=${CHROME_PATH:-"/c/Program Files/Google/Chrome/Application/chrome.exe"}
for p in home:/ courses:/courses mech:/mechanical-engineering contact:/contact; do
  n=${p%%:*}; u=${p#*:}
  npx -y lighthouse@12 "$base$u" --quiet --only-categories=performance,accessibility,best-practices,seo \
    --chrome-flags="--headless=new" --output=json --output-path="perf/$label-$n.json" >/dev/null 2>&1 || { echo "$n: lighthouse failed"; continue; }
  node -e "const r=require('./perf/$label-$n.json');if(r.runtimeError){console.log('$n','ERROR',r.runtimeError.code);process.exit()}const c=r.categories,a=r.audits;console.log('$n'.padEnd(8),Object.values(c).map(x=>x.id+':'+Math.round(x.score*100)).join(' '),'| FCP',a['first-contentful-paint'].displayValue,'LCP',a['largest-contentful-paint'].displayValue,'TBT',a['total-blocking-time'].displayValue,'CLS',a['cumulative-layout-shift'].displayValue)"
done
