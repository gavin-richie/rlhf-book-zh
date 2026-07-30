import re, sys, io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
with open('E:/Disk/Work/CodeBase/WebStormProjects/rlhf-book-zh/src/content/en-rendered/ch08.html', encoding='utf-8') as f:
    html = f.read()
# Find context around 'dpo_reward'
for m in re.finditer(r'(.{150}dpo_reward.{200})', html):
    print('dpo_reward ctx:')
    print(m.group(0).replace('\xa0', ' ')[:400])
    print()
    break
# Find context around 'eq:'
for m in list(re.finditer(r'(.{60}eq[ :\.].{120})', html))[:5]:
    print('eq ctx:', m.group(0).replace('\xa0', ' ')[:200])
print()
# Math-related content
m4 = re.findall(r'rac\{[^}]+\}', html)
print('frac matches:', m4[:5])
print('distinct classes:', sorted(set(re.findall(r'class="([^"]+)"', html))))
print('eq anchors:', re.findall(r'href="#eq-[^"]+"|id="eq-[^"]+"', html)[:5])
print('\\\(  escapes:', html.count('\\('))
print('\\\[  escapes:', html.count('\\['))
