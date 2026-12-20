import os
import subprocess

def main():
    target_path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js'
    
    with open(r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\scripts\source_code_template.js', 'r', encoding='utf-8') as f:
        full_code = f.read()

    with open(target_path, 'w', encoding='utf-8') as f:
        f.write(full_code)

    print(f"[OK] Wrote {len(full_code)} bytes to {target_path}")
    res = subprocess.run(['node', '--check', target_path], capture_output=True, text=True)
    if res.returncode == 0:
        print("[OK] node --check passed with 0 syntax errors!")
    else:
        print("[FAIL] node --check failed:\n", res.stderr)

if __name__ == '__main__':
    main()
