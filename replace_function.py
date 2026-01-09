#!/usr/bin/env python3

# 替换updateRoomsContainer函数的Python脚本

import re

# 读取临时文件中的新函数内容
with open('/Users/a1/Desktop/程序/hostel-management/temp-updateRoomsContainer.js', 'r') as f:
    new_function = f.read()

# 读取原文件内容
with open('/Users/a1/Desktop/程序/hostel-management/index.html', 'r') as f:
    content = f.read()

# 定义正则表达式模式来匹配整个updateRoomsContainer函数
pattern = r'function updateRoomsContainer\(\)\s*{[\s\S]*?}\s*//' 

# 使用正则表达式替换函数
new_content = re.sub(pattern, new_function + '    //', content)

# 写入修改后的内容
with open('/Users/a1/Desktop/程序/hostel-management/index.html', 'w') as f:
    f.write(new_content)

print("函数替换完成！")