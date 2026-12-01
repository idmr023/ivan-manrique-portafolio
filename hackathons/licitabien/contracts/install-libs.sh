#!/usr/bin/env bash
# Descarga las librerías de Foundry en contracts/lib/ con los commits fijados.
#
# En el repo original eran submódulos de git. Dentro del portafolio no lo son:
# un submódulo anidado sin .gitmodules en la raíz rompe el clonado en Netlify/Vercel.
#
# Uso (desde cualquier carpeta):  bash hackathons/licitabien/contracts/install-libs.sh
set -euo pipefail

LIB_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/lib"
mkdir -p "$LIB_DIR"

install_lib() { # nombre url commit
  local name=$1 url=$2 sha=$3 dir="$LIB_DIR/$1"
  if [ -d "$dir/.git" ] && [ "$(git -C "$dir" rev-parse HEAD)" = "$sha" ]; then
    echo "✔ $name ya está en $sha"
    return
  fi
  rm -rf "$dir"
  git init -q "$dir"
  git -C "$dir" remote add origin "$url"
  git -C "$dir" fetch -q --depth 1 origin "$sha"
  git -C "$dir" checkout -q FETCH_HEAD
  git -C "$dir" submodule update -q --init --recursive --depth 1
  echo "✔ $name → $sha"
}

install_lib forge-std              https://github.com/foundry-rs/forge-std                         1eea5bae12ae557d589f9f0f0edae2faa47cb262
install_lib openzeppelin-contracts https://github.com/openzeppelin/openzeppelin-contracts          e4f70216d759d8e6a64144a9e1f7bbeed78e7079
install_lib eas-contracts          https://github.com/ethereum-attestation-service/eas-contracts   d223e17208aa110dd5ec694d77324a2321d93201

echo "Listo. Siguiente paso: cd contracts && forge test"
