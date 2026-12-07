#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
if [ "$#" -ne 1 ]; then
  echo "Usage: sh scripts/create-lan-cert.sh <laptop LAN IP>" >&2
  exit 1
fi

umask 077
mkdir -p certs
ip=$1
if [ ! -f certs/rootCA.pem ] && [ ! -f certs/rootCA-key.pem ]; then
  openssl req -x509 -newkey rsa:3072 -nodes -sha256 -days 365 \
    -subj '/CN=SynthTrack LAN Root' \
    -addext 'basicConstraints=critical,CA:TRUE,pathlen:0' \
    -addext 'keyUsage=critical,keyCertSign,cRLSign' \
    -keyout certs/rootCA-key.pem -out certs/rootCA.pem
fi
openssl req -new -newkey rsa:2048 -nodes -sha256 \
  -subj "/CN=$ip" -keyout certs/synthtrack-key.pem \
  -out certs/synthtrack.csr
openssl x509 -req -sha256 -days 30 \
  -in certs/synthtrack.csr -CA certs/rootCA.pem -CAkey certs/rootCA-key.pem \
  -CAcreateserial -out certs/synthtrack.pem -extfile /dev/stdin <<EOF
basicConstraints=critical,CA:FALSE
keyUsage=critical,digitalSignature,keyEncipherment
extendedKeyUsage=serverAuth
subjectAltName=IP:$ip,IP:127.0.0.1,DNS:localhost
EOF
openssl x509 -in certs/rootCA.pem -outform DER -out certs/rootCA.cer
openssl verify -CAfile certs/rootCA.pem -verify_ip "$ip" certs/synthtrack.pem
