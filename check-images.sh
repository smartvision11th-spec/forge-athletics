#!/bin/sh
# Run on a machine with internet: every line should say 200.
grep -o '"[0-9]\{10,\}-[0-9a-f]*"' js/content.js | tr -d '"' | while read id; do
  echo "$(curl -s -o /dev/null -w '%{http_code}' "https://images.unsplash.com/photo-$id?w=200") $id"; done
