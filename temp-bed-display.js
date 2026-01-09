                    // 获取当前床位的客人信息
                    const bedGuest = guests.find(g => 
                        g.roomId === room.id && g.bedId === bedId && 
                        (g.status === "checked-in" || g.status === "overdue")
                    );
                    
                    // 生成性别标识HTML - 使用小圆圈
                    const genderIcon = bedGuest ? 
                        `<span class="inline-block w-3 h-3 rounded-full ml-2" style="background-color: ${bedGuest.gender === '男' ? '#3B82F6' : '#EC4899'};"></span>` : '';
                    
                    // 生成民族标识（第一个字）
                    const ethnicityChar = bedGuest && bedGuest.ethnicity ? 
                        `<span class="ml-2 text-xs">${bedGuest.ethnicity.charAt(0)}</span>` : '';
                    
                    bedsHtml += `
                        <div style="background-color: ${bgColor};