#!/bin/sh
# usage: heygen_put.sh <file> <upload_url> [content-type]
# The PUT step between HeyGen's create_asset_upload and complete_asset_upload.
# Without the server-side-encryption header S3 refuses the upload.
set -e
curl -sf -X PUT -H "content-type: ${3:-audio/wav}" -H "x-amz-server-side-encryption: AES256" \
  --data-binary @"$1" "$2" && echo "uploaded $1"
