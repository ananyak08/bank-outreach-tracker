#!/bin/bash
# Bank Research Automation Script
# This script helps gather publicly available information about banks

BANK_NAME="$1"
BANK_URL="$2"

echo "Researching: $BANK_NAME"
echo "URL: $BANK_URL"
echo "---"

# Try to fetch about page
curl -s -L "${BANK_URL}/about" -A "Mozilla/5.0" | grep -i "community\|leadership\|branches\|locations" | head -20

# Try to fetch leadership/executive info
curl -s -L "${BANK_URL}/about/leadership" -A "Mozilla/5.0" | grep -i "officer\|director\|president\|executive" | head -10

# Try to fetch news/press releases
curl -s -L "${BANK_URL}/newsroom" -A "Mozilla/5.0" | head -50
curl -s -L "${BANK_URL}/news" -A "Mozilla/5.0" | head -50

echo "Research complete for $BANK_NAME"
