import sys

file_path = r"C:\Users\arraa\Desktop\Daraz_Play_Discribe\mirror\site\app\bd_bn.html"

# Read all lines
with open(file_path, 'r', encoding='utf-8') as f:
    lines = f.readlines()

# Remove CSS block (lines 5-26 original)
# We'll filter out lines whose original index is in that range.
filtered = []
for idx, line in enumerate(lines):
    # idx is 0-based; original line numbers are idx+1
    if not (5 <= idx+1 <= 26):
        filtered.append(line)

# Remove init-loader block (original lines 47-54)
# After previous filtering, the line numbers have changed.
# Let's find the new indices for the init-loader block.
# We'll scan for the pattern "<div id=\"init-loader\">" in the filtered list.
init_loader_start = None
for i, line in enumerate(filtered):
    if '<div id="init-loader">' in line:
        init_loader_start = i
        break

if init_loader_start is not None:
    # Find the end of the block (</div>)
    end_idx = None
    for j in range(init_loader_start, len(filtered)):
        if '</div>' in filtered[j]:
            end_idx = j
            break
    if end_idx is not None:
        # Remove from init_loader_start to end_idx inclusive
        filtered = filtered[:init_loader_start] + filtered[end_idx+1:]

# Now insert the desktop stylesheet link after the second preload link
# Find the second preload link (Bebas Neue) and its closing quote
insert_after_idx = None
for i, line in enumerate(filtered):
    if 'href="https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap"' in line:
        # Look for the closing quote line after this link
        j = i + 1
        while j < len(filtered) and '">' not in filtered[j]:
            j += 1
        if j < len(filtered) and '">' in filtered[j]:
            # Insert after this line (j)
            insert_after_idx = j + 1
            break

if insert_after_idx is not None:
    new_link = '  <link rel="stylesheet" href="/styles-desktop.css">\n'
    filtered.insert(insert_after_idx, new_link)

# Write back
with open(file_path, 'w', encoding='utf-8') as f:
    f.writelines(filtered)