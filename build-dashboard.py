"""Embed the operational workspace into the existing self-contained dashboard."""
from pathlib import Path
import re

root = Path(__file__).resolve().parent
page = root / 'index.html'
html = page.read_text()
start = '<!-- CAPS PLAN START -->'
end = '<!-- CAPS PLAN END -->'
html = re.sub(re.escape(start) + r'.*?' + re.escape(end) + r'\n?', '', html, flags=re.S)
js = (root / 'plan-action.js').read_text()
if '</script' in js.lower():
    raise ValueError('Inline script contains an unsafe closing tag')
if html.count('</body>') != 1:
    raise ValueError('Expected one closing body tag')
# Correct unsupported certification claims before operational use.
html = html.replace('As an Asian-Indian-American-owned firm, Consultadd is eligible, and the certificate is the single biggest unlock for invitations and Tier-2 subcontracts.', 'CAPS eligibility and certification are unverified. Confirm ownership, control and applicable program requirements before making any declaration; never claim certification without an approved certificate.')
html = html.replace('Consultadd is eligible as an Asian-Indian-American-owned firm. Apply via the NY/NJ regional council.', 'Eligibility has not been established. Have the authorized owner verify program requirements before applying or claiming eligibility.')
html = html.replace('Attach NMSDC MBE certification (CAPS is eligible as an Asian-Indian-American-owned firm) to enter the supplier-diversity pipeline and Tier-2 programs.', 'Attach a valid approved certification only if CAPS actually holds it and the buyer requires it. Eligibility is not verified.')
html = html.replace('Get NMSDC MBE certification first.', 'Verify certification requirements and eligibility.')
html = html.replace('NMSDC MBE certification needed', 'verify buyer-specific certification requirements')
html = html.replace('Indian-American decision makers', 'Association-network contacts')
html = html.replace('Named Indian-American decision makers', 'Named association-network contacts')
html = html.replace('No one is listed because of a surname.', 'Association participation is not evidence of ethnicity or citizenship; use professional relevance, not inferred identity, for outreach.')
block = start + '\n<script>\n' + js + '\n</script>\n' + end
html = html.replace('</body>', block + '\n</body>')
page.write_text(html)
print('Updated index.html with Plan in action; no private operational state embedded.')
