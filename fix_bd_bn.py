import re

file_path = r"C:\Users\arraa\Desktop\Daraz_Play_Discribe\mirror\site\app\bd_bn.html"

# Read file
with open(file_path, 'r', encoding='utf-8') as f:
    lines = f.readlines()

# Remove <style> block
lines = [line for line in lines if not ('<style>' in line or '</style>' in line)]

# Remove init-loader block
filtered = []
inside = False
for line in lines:
    if '<div id="init-loader">' in line:
        inside = True
    elif '</div>' in line and inside:
        inside = False
        filtered.append(line)
    elif not inside:
        filtered.append(line)

lines = filtered

# Insert desktop stylesheet link after the second preload style
insert_after = None
for i, line in enumerate(lines):
    if 'href="https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap"' in line:
        # Find the line with the closing quote after this link
        j = i + 1
        while j < len(lines) and '">' not in lines[j]:
            j += 1
        if j < len(lines) and '">' in lines[j]:
            insert_after = j + 1
            break

if insert_after is not None:
    new_link = '  <link rel="stylesheet" href="/styles-desktop.css">\n'
    lines.insert(insert_after, new_link)

# Write back
with open(file_path, 'w', encoding='utf-8') as f:
    f.writelines(lines)