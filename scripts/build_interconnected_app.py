import os
import subprocess

def main():
    server_dir = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server'
    app_html_path = os.path.join(server_dir, 'app.html')

    # Read the current app.html as base
    with open(app_html_path, 'r', encoding='utf-8') as f:
        current_html = f.read()

    print(f"Current app.html size: {len(current_html)} bytes")

if __name__ == '__main__':
    main()
