with open(r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js', 'r', encoding='utf-8') as f:
    text = f.read()

target = '<p class="text-xs text-slate-400 mt-0.5">Active persona: <strong class="text-amber-300 font-bold">${currentRole.replace(/_/g, \' \')}</strong></p>'
replacement = '''<div class="flex flex-wrap items-center gap-2 mt-1">
              <p class="text-xs text-slate-400">Active persona: <strong class="text-amber-300 font-bold">${currentRole.replace(/_/g, ' ')}</strong></p>
              <span class="px-2 py-0.5 bg-slate-800 text-slate-300 rounded-md text-[10px] font-semibold border border-slate-700 inline-flex items-center space-x-1">
                <i class="fa-solid fa-user-shield text-emerald-400"></i>
                <span>Strict Task Isolation Active • Only your assigned tasks shown</span>
              </span>
            </div>'''

if target in text:
    text = text.replace(target, replacement, 1)
    with open(r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js', 'w', encoding='utf-8') as f:
        f.write(text)
    print('[OK] Added strict isolation badge to Dashboard!')
else:
    print('[FAIL] Target not found!')
