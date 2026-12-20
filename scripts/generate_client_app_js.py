import os
import subprocess

def main():
    script_path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js'
    
    # We will generate client_app.js using python file writing
    with open(r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\scripts\app_js_source.js', 'r', encoding='utf-8') as src:
        code = src.read()
    
    with open(script_path, 'w', encoding='utf-8') as f:
        f.write(code)
    
    print(f"Wrote {len(code)} bytes to {script_path}")
    res = subprocess.run(['node', '--check', script_path], capture_output=True, text=True)
    if res.returncode == 0:
        print("[OK] node --check passed with 0 errors!")
    else:
        print("[FAIL] node --check failed:\n", res.stderr)

if __name__ == '__main__':
    main()
