#!/usr/bin/env bash
# Uses Node 22 from ~/.local only. Does not change system Node or Odoo.
set -euo pipefail
NODE_HOME="${HOME}/.local/node-v22.14.0-linux-x64/bin"
if [[ ! -x "${NODE_HOME}/node" ]]; then
  echo "Node 22 was not found at ${NODE_HOME}"
  exit 1
fi
export PATH="${NODE_HOME}:${PATH}"
cd "$(dirname "$0")"
echo "Using $(node -v) from ${NODE_HOME}"
echo "System /usr/bin/node stays $(/usr/bin/node -v)"
npm run dev
