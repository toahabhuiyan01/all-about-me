#!/usr/bin/env bash
# Build the résumé PDF from the portfolio's content files and publish it to
# the site so "Download Resume" always serves the latest version.
#
#   ./resume/scripts/build.sh
#
# Requires: python3, tectonic (brew install tectonic)

set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
RESUME_DIR="$REPO_ROOT/resume"
SITE_PUBLIC="$REPO_ROOT/portpolio/public"

cd "$REPO_ROOT"

echo "1/3  Generating LaTeX sections from site content"
python3 "$RESUME_DIR/scripts/build_resume.py"

echo "2/3  Compiling PDF"
cd "$RESUME_DIR"
rm -f dist/main.pdf
if ! tectonic -X compile main.tex --outdir dist --keep-logs > /tmp/resume-build.log 2>&1; then
  echo "ERROR: LaTeX compilation failed. Log tail:" >&2
  tail -25 /tmp/resume-build.log >&2
  exit 1
fi

if [[ ! -f dist/main.pdf ]]; then
  echo "ERROR: dist/main.pdf was not produced" >&2
  exit 1
fi

echo "3/3  Publishing to the site"
cp dist/main.pdf "$RESUME_DIR/Toaha-Bhuiyan-Resume.pdf"
cp dist/main.pdf "$SITE_PUBLIC/resume.pdf"

echo
echo "Done."
echo "  source PDF : resume/Toaha-Bhuiyan-Resume.pdf"
echo "  site copy  : portpolio/public/resume.pdf"
if command -v pdfinfo >/dev/null 2>&1; then
  echo "  pages      : $(pdfinfo dist/main.pdf | awk '/^Pages:/{print $2}')"
  echo "  title      : $(pdfinfo dist/main.pdf | sed -n 's/^Title:[[:space:]]*//p')"
fi
