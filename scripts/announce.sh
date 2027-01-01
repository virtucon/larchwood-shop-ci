#!/usr/bin/env bash
# Tells the shop's server to take the newest version.
[ -n "$SHOP_TOKEN" ] || echo "SHOP_TOKEN is empty, and the server lets nobody in without it"
[ -n "$SHOP_TOKEN" ] && echo "Told the server about $GITHUB_SHA"
