# scripts/update_new_so_status.py
path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js'
with open(path, 'r', encoding='utf-8') as f:
    text = f.read()

text = text.replace(
    "status: 'DRAFT_CHECKLIST_PENDING',",
    "status: 'PENDING_FINANCE_APPROVAL',",
    1
)

text = text.replace(
    "Next Step: Verify Customer, Bank, and GST details before submitting for Finance approval.",
    "Order forwarded to Finance User (Srinivasan R) for customer, bank, and GST compliance verification and sign-off.",
    1
)

with open(path, 'w', encoding='utf-8') as f:
    f.write(text)

print('[OK] Updated newSO status to PENDING_FINANCE_APPROVAL and alert text!')
