        // 更新房间容器
        function updateRoomsContainer() {
            const roomsContainer = document.getElementById('rooms-container');
            
            if (rooms.length === 0) {
                roomsContainer.innerHTML = '<p class="text-gray-500 text-center py-4 col-span-full">暂无房间信息</p>';
                return;
            }
            
            let html = '';
            rooms.forEach(room => {
                const occupiedBeds = guests.filter(guest => 
                    guest.roomId === room.id && (guest.status === "checked-in" || guest.status === "overdue")
                ).length;
                
                const totalBeds = room.bedCount;
                
                const statusClass = occupiedBeds === 0 ? "bg-secondary" : 
                                   occupiedBeds === totalBeds ? "bg-warning" : "bg-primary";
                
                // 自动判断房间性别类型
                const roomGuests = guests.filter(guest => 
                    guest.roomId === room.id && (guest.status === "checked-in" || guest.status === "overdue")
                );
                let genderType = "空房";
                if (roomGuests.length > 0) {
                    const genders = [...new Set(roomGuests.map(guest => guest.gender))];
                    if (genders.length === 1) {
                        genderType = genders[0] === "男" ? "全男" : "全女";
                    } else {
                        genderType = "混住";
                    }
                }
                
                // 性别类型颜色
                let genderTypeClass = "bg-gray-100 text-gray-800";
                if (genderType === "全男") {
                    genderTypeClass = "bg-blue-100 text-blue-800";
                } else if (genderType === "全女") {
                    genderTypeClass = "bg-pink-100 text-pink-800";
                } else if (genderType === "混住") {
                    genderTypeClass = "bg-purple-100 text-purple-800";
                }
                
                // 生成床位HTML
                let bedsHtml = '';
                let bedIndex = 1;
                
                const bedType = room.roomType;
                for (let i = 0; i < room.bedCount; i++) {
                    const bedKey = `${bedType}-${i + 1}`;
                    const bedId = `${room.id}-${bedType}-${i + 1}`;
                    const isOccupied = guests.some(guest => 
                        guest.roomId === room.id && 
                        guest.bedId === bedId && 
                        (guest.status === "checked-in" || guest.status === "overdue")
                    );
                    
                    // 使用房间对象中存储的维修状态，默认false
                    const isMaintenance = room.beds && room.beds[bedKey] ? room.beds[bedKey].maintenance : false;
                    
                    // 根据床位类型设置基础颜色
                    let baseColor = '';
                    if (bedType === 'premium') {
                        baseColor = '#3B82F6'; // 高级床位蓝色
                    } else {
                        baseColor = '#10B981'; // 标准床位绿色
                    }
                    
                    // 根据床位状态调整颜色
                    let bedClass = '';
                    let bgColor = baseColor;
                    
                    if (isMaintenance) {
                        bedClass = 'bed-maintenance';
                        bgColor = '#F59E0B'; // 维修状态黄色
                    } else if (isOccupied) {
                        // 检查是否超时
                        const guest = guests.find(g => 
                            g.roomId === room.id && g.bedId === bedId && 
                            (g.status === "checked-in" || g.status === "overdue")
                        );
                        
                        if (guest && guest.status === "overdue") {
                            bgColor = '#EF4444'; // 超时状态红色
                        } else {
                            bgColor = '#F59E0B'; // 正常入住黄色
                        }
                    }
                    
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