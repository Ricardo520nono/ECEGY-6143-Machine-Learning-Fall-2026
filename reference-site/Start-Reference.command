#!/bin/zsh
# Localhost only. No packages need to be installed to use this reference.
cd -- "${0:A:h}" || exit 1
exec python3 serve.py
