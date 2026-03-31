// Azure OpenAI Service for Journal Generation
class AzureOpenAIService {
    constructor() {
        this.config = AI_CONFIG;
    }

    // 验证配置
    validateConfig() {
        if (!this.config.isConfigured()) {
            throw new Error('Azure OpenAI configuration incomplete, please configure API settings first');
        }
    }

    // 构建请求URL
    buildRequestUrl() {
        const endpoint = this.config.AZURE_OPENAI_ENDPOINT.replace(/\/$/, '');
        const deployment = this.config.AZURE_OPENAI_DEPLOYMENT_NAME;
        const apiVersion = this.config.AZURE_OPENAI_API_VERSION;
        return `${endpoint}/openai/deployments/${deployment}/chat/completions?api-version=${apiVersion}`;
    }

    // 发送请求到Azure OpenAI
    async sendRequest(messages, options = {}) {
        this.validateConfig();
        
        const url = this.buildRequestUrl();
        const requestBody = {
            messages: messages,
            max_tokens: options.maxTokens || this.config.MAX_TOKENS,
            temperature: options.temperature || this.config.TEMPERATURE,
            response_format: options.responseFormat || { type: "text" }
        };

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'api-key': this.config.AZURE_OPENAI_API_KEY
                },
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({ error: { message: 'Unknown error' } }));
                throw new Error(`Azure OpenAI API error: ${errorData.error?.message || response.statusText}`);
            }

            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Azure OpenAI request failed:', error);
            throw error;
        }
    }

    // 分析照片并生成手账布局
    async analyzePhotosAndGenerateJournal(photos) {
        if (!this.config.isConfigured()) {
            throw new Error('Azure OpenAI configuration incomplete, please configure API settings first');
        }

        console.log('Starting photo compression and processing...');
        
        // 压缩照片并转换为base64
        const compressedPhotos = await Promise.all(
            photos.map(async (photo, index) => {
                try {
                    const compressedBase64 = await this.compressImageToBase64(photo.src, 50); // 压缩到50KB
                    return {
                        id: index + 1,
                        name: photo.name,
                        base64: compressedBase64
                    };
                } catch (error) {
                    console.error(`Failed to compress photo ${photo.name}:`, error);
                    throw new Error(`Photo ${photo.name} processing failed`);
                }
            })
        );

        console.log('Photo compression completed, starting AI call...');

        // 获取更准确的画布尺寸预估
        let canvasWidth = 800;
        let canvasHeight = 600;
        
        // 基于窗口尺寸和CSS布局规则计算实际画布尺寸
        const windowWidth = window.innerWidth;
        
        // 计算逻辑：
        // 1. app-container: max-width: 1400px, padding: 20px (左右各20px)
        // 2. workspace-section: padding: 30px (左右各30px)
        // 3. canvas-container: border: 2px (左右各2px)
        // 所以实际画布宽度 = min(windowWidth - 40, 1400) - 60 - 4
        
        const maxAppWidth = Math.min(windowWidth - 40, 1400); // app-container实际宽度
        const actualCanvasWidth = maxAppWidth - 64; // 减去workspace padding和border
        
        if (actualCanvasWidth > 0 && actualCanvasWidth > 400) { // 确保是合理的尺寸
            canvasWidth = actualCanvasWidth;
        }
        
        console.log(`=== AI Analysis Phase Canvas Size Calculation ===`);
        console.log('Window width:', windowWidth);
        console.log('Max app width:', maxAppWidth);
        console.log('Calculated canvas width:', canvasWidth);
        console.log(`=== Final Canvas Size: ${canvasWidth} x ${canvasHeight} ===`);

        // Get user's language preference for content generation
        const userLanguage = (typeof i18n !== 'undefined') ? i18n.getAILanguage() : 'en';
        const templateTexts = (typeof i18n !== 'undefined') ? {
            travel: i18n.getTemplateText('travel'),
            daily: i18n.getTemplateText('daily'),
            memories: i18n.getTemplateText('memories')
        } : {
            travel: [
                "Today's journey was unforgettable...",
                "In this beautiful place, I felt...",
                "What impressed me most about this trip was...",
                "Time with friends is always wonderful",
                "The scenery here is absolutely beautiful!",
                "Recording this special moment"
            ],
            daily: [
                "Today is a beautiful day",
                "Little happiness in life",
                "Cherish every moment",
                "Learned something new today",
                "Grateful for the beauty in life",
                "Recording today's mood"
            ],
            memories: [
                "Those beautiful memories",
                "Time flies, but these moments are forever treasured",
                "Time spent with important people",
                "These photos carry our stories",
                "Every photo has its story",
                "Memories are the most precious treasure"
            ]
        };

        const systemPrompt = `You are a senior journal designer and spatial layout expert. Your task is to analyze user photos and create visually rich, space-filled journal layouts.

Core Design Philosophy:
**Zero Space Waste Principle** - Every inch of canvas should serve a purpose, creating visual satisfaction

## 📐 Spatial Analysis Methodology
1. **Canvas Zoning Strategy**: Divide canvas into 9 grids, each area must have element distribution
2. **Blank Area Identification**: Place large elements (photos) first, then identify and fill all blank areas
3. **Visual Weight Balance**: Ensure left-right and top-bottom regions have balanced visual weight
4. **Edge Activation**: Pay special attention to canvas edges and corners, these areas are easily neglected

## 📸 Photo Layout Strategy
- **Size Standards**: Width 300-380px, height 225-285px (must be prominent and have presence)
- **Distribution Principle**: Diagonal distribution, avoid clustering, form visual triangles
- **Rotation Angle**: -12 to +12 degrees, creating natural handcrafted feel
- **Spacing Control**: Maintain at least 80px distance between photos, reserve space for text

## 🎨 Decoration Element Enrichment (Key Improvement)
- **Quantity Requirement**: 10-15 decoration elements (previously too few)
- **Size Hierarchy**: Large decorations (scale 1.2-1.8), medium decorations (0.8-1.2), small decorations (0.5-0.8)
- **Opacity Gradient**: Main decorations (0.7-0.9), auxiliary decorations (0.4-0.7), background decorations (0.2-0.5)
- **Filling Strategy**:
  * Around photos: Scatter small decorations to create atmosphere
  * Large blank areas: Place medium-large decorations
  * Edge corners: Small decorations as accents
  * Around text: Tiny decorations as embellishments

## ✍️ Text Content Strategy
- **Quantity Increase**: 5-8 text segments (increase density)
- **Length Control**: 15-25 characters per segment, 2-3 lines, separated by \\n
- **Distribution Strategy**:
  * Prioritize filling large blank areas
  * Close to but not overlapping photo edges
  * Evenly distributed in four directions
  * Utilize corner and edge spaces
- **Rotation Details**: -4 to +4 degrees micro-rotation

## 🎯 Avoid Common Problems
- ❌ Central Clustering: All elements crowding toward center
- ❌ Edge Abandonment: Four sides and corners empty
- ❌ Sparse Decorations: Not enough decoration elements
- ❌ Too Few Texts: Large areas without text filling
- ❌ Uniform Sizing: All elements similar size lacking hierarchy

## 🎪 Theme Decoration Material Library
**Travel Theme**: ✈️🗺️📍🎒🏔️🌊🌺⭐🌙☀️🚗🏖️🌍🎫🏝️📸🛫🌅🧳🗽🎭
**Daily Life**: 💝🌸🦋🌈💫🎈🎀🌻🍃💖☕🏠🌙🎵📖🌿🕊️💐🎨🕯️🎂
**Food Memories**: 🍰🍕🍜🥘🍱🍓🥂🍷🧁🍪🥐🍯🫖☕🍉🥝🧀🍫🍭🎂
**Festival Celebration**: 🎊🎉🎈🎁🎀🎂🎆🎇🎊✨💫⭐🌟🎪🎭🎨🎵🎶🎸
**Natural Scenery**: 🌸🌺🌻🌷🌹🍀🌿🌾🌵🌲🌳🍄🦋🐝🌈⛅☀️🌙⭐

## Text Content Templates by Language (${userLanguage}):
**Travel Texts**: ${JSON.stringify(templateTexts.travel)}
**Daily Texts**: ${JSON.stringify(templateTexts.daily)}
**Memories Texts**: ${JSON.stringify(templateTexts.memories)}

IMPORTANT: Generate text content in ${userLanguage === 'zh-CN' ? 'Chinese (Simplified)' : 'English'} language based on user preference.

## 📋 布局输出格式

你必须返回一个完整的JSON对象，包含以下结构：

{
  "theme": "travel|daily|memories",
  "background": {
    "type": "gradient|solid|pattern",
    "colors": ["#color1", "#color2"],
    "direction": "45deg"
  },
  "pages": [
    {
      "pageIndex": 0,
      "photoLayouts": [
        {
          "photoId": 1,
          "x": 120,
          "y": 80,
          "width": 220,
          "height": 160,
          "rotation": -8
        }
      ],
      "decorations": [
        {
          "content": "✈️",
          "x": 350,
          "y": 120,
          "rotation": 25,
          "opacity": 0.7,
          "scale": 1.3
        },
        {
          "content": "🌟",
          "x": 650,
          "y": 200,
          "rotation": -15,
          "opacity": 0.6,
          "scale": 0.8
        }
      ],
      "textElements": [
        {
          "content": "今天的旅程让人难忘\n山海之间的美景让人沉醉\n每一刻都值得珍藏",
          "x": 450,
          "y": 320,
          "rotation": -2,
          "fontSize": "16px",
          "color": "#2c3e50",
          "fontFamily": "Comic Sans MS, cursive"
        },
        {
          "content": "记录下这美好的时光\n风景如画的地方\n心情也变得格外美好",
          "x": 150,
          "y": 480,
          "rotation": 3,
          "fontSize": "14px",
          "color": "#666",
          "fontFamily": "Comic Sans MS, cursive"
        }
      ]
    }
  ]
}

## 🎯 具体布局执行指南

**画布规格**: ${canvasWidth}px × ${canvasHeight}px

### Step 1: 照片主体布局
- **尺寸要求**: 宽300-380px，高225-285px（必须显眼）
- **分布模式**: 对角线或三角形分布，避免中心聚集
- **旋转范围**: -12°到+12°，营造手工自然感
- **最小间距**: 照片边缘间至少80px，为文字预留空间

### Step 2: 空白区域识别与填充
1. **大空白区域**(>200px): 放置文字块 + 中型装饰
2. **中等空白**(100-200px): 放置小文字 + 小装饰群组
3. **小空白**(50-100px): 单个装饰元素
4. **边缘角落**: 必须放置点缀装饰，不能空着

### Step 3: 文字内容分布(5-8段)
- **长度标准**: 每段15-25字符，2-3行，用\\n换行
- **位置策略**:
  * 优先填充最大空白区域
  * 围绕照片边缘分布（不重叠）
  * 四角都要有文字元素
  * 边缘区域要利用
- **旋转细调**: -4°到+4°微倾斜

### Step 4: 装饰元素密集化(10-15个)
**层次分布**:
- **主装饰**(3-4个): scale 1.2-1.8, opacity 0.7-0.9, 主题相关emoji
- **次装饰**(4-6个): scale 0.8-1.2, opacity 0.5-0.8, 几何图形
- **背景装饰**(3-5个): scale 0.5-0.8, opacity 0.3-0.6, 线条点缀

**分布要求**:
- 每个9宫格区域至少1个装饰
- 照片周围散布小装饰营造氛围
- 文字附近添加极小装饰点缀
- 边缘必须有装饰激活

### Step 5: 最终平衡检查
- ✅ 左右视觉重量平衡
- ✅ 上下区域均有分布
- ✅ 无大面积空白(>150px空白区)
- ✅ 边缘四角都有元素
- ✅ 装饰数量≥10个
- ✅ 文字段落≥5段

**素材选择指南**:
根据照片内容选择对应主题装饰，确保装饰与内容相关性。

只返回JSON，不要包含任何其他文字或解释。`;

        // 构建包含图片的多部分消息
        const userMessageContent = [
            {
                type: "text",
                text: `Please design journal layouts for the following ${photos.length} photos. Please carefully analyze the content, colors, and themes of each photo:\n`
            }
        ];

        // 添加每张照片
        compressedPhotos.forEach((photo, index) => {
            userMessageContent.push({
                type: "image_url",
                image_url: {
                    url: photo.base64
                }
            });
            
            userMessageContent.push({
                type: "text",
                text: `\nPhoto ${photo.id}: ${photo.name}\n`
            });
        });

        userMessageContent.push({
            type: "text",
            text: "\nGenerate complete journal design JSON based on the actual content of these photos."
        });

        const messages = [
            { role: 'system', content: systemPrompt },
            {
                role: 'user',
                content: userMessageContent
            }
        ];

        const response = await this.sendRequest(messages, {
            maxTokens: 3000,
            temperature: 0.8,
            responseFormat: { type: "json_object" }
        });

        const content = response.choices[0].message.content;
        console.log('AI Response Content:', content);
        
        const journalDesign = JSON.parse(content);
        
        // 不在这里处理设计，而是返回原始AI响应和照片数据
        // 让script.js在画布显示后再处理
        return {
            aiDesign: journalDesign,
            photos: photos
        };
    }

    // 压缩图片到指定大小并转换为base64
    async compressImageToBase64(imageSrc, targetSizeKB = 50) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.crossOrigin = 'anonymous';
            
            img.onload = () => {
                try {
                    // 创建canvas进行压缩
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');
                    
                    // 计算压缩后的尺寸
                    let { width, height } = this.calculateCompressedSize(img.width, img.height, targetSizeKB);
                    
                    canvas.width = width;
                    canvas.height = height;
                    
                    // 绘制压缩后的图片
                    ctx.drawImage(img, 0, 0, width, height);
                    
                    // 尝试不同的质量设置来达到目标大小
                    let quality = 0.8;
                    let base64Data;
                    let attempts = 0;
                    const maxAttempts = 5;
                    
                    do {
                        base64Data = canvas.toDataURL('image/jpeg', quality);
                        const currentSizeKB = this.getBase64SizeKB(base64Data);
                        
                        console.log(`压缩尝试 ${attempts + 1}: 质量=${quality}, 大小=${currentSizeKB}KB`);
                        
                        if (currentSizeKB <= targetSizeKB || attempts >= maxAttempts) {
                            break;
                        }
                        
                        // 调整质量
                        quality *= 0.8;
                        attempts++;
                    } while (attempts < maxAttempts);
                    
                    console.log(`最终压缩结果: 大小=${this.getBase64SizeKB(base64Data)}KB`);
                    resolve(base64Data);
                    
                } catch (error) {
                    reject(new Error(`图片压缩失败: ${error.message}`));
                }
            };
            
            img.onerror = () => {
                reject(new Error('图片加载失败'));
            };
            
            img.src = imageSrc;
        });
    }

    // 计算压缩后的尺寸
    calculateCompressedSize(originalWidth, originalHeight, targetSizeKB) {
        // 估算压缩比例，基于目标文件大小
        const maxDimension = Math.min(800, Math.sqrt(targetSizeKB * 1000)); // 根据目标大小估算最大尺寸
        
        let width = originalWidth;
        let height = originalHeight;
        
        if (width > maxDimension || height > maxDimension) {
            const ratio = Math.min(maxDimension / width, maxDimension / height);
            width = Math.floor(width * ratio);
            height = Math.floor(height * ratio);
        }
        
        return { width, height };
    }

    // 计算base64字符串的大小（KB）
    getBase64SizeKB(base64String) {
        // base64字符串格式: "data:image/jpeg;base64,..."
        const base64Data = base64String.split(',')[1];
        const sizeInBytes = (base64Data.length * 3) / 4;
        return Math.round(sizeInBytes / 1024);
    }

    // 处理AI返回的设计方案
    processJournalDesign(design, photos, canvasWidth = 800, canvasHeight = 600) {
        const pages = [];
        
        console.log('=== Starting AI Design Processing ===');
        console.log('AI Design Data:', design);
        console.log(`Actual Canvas Size: ${canvasWidth} x ${canvasHeight}`);
        
        // 验证AI响应的基本结构
        if (!design.pages || !Array.isArray(design.pages)) {
            console.error('AI响应缺少pages数组');
            throw new Error('AI响应格式不正确：缺少pages数组');
        }

        // 处理每一页
        design.pages.forEach((aiPage, pageIndex) => {
            const startIndex = pageIndex * 4; // 每页最多4张照片
            const pagePhotos = photos.slice(startIndex, startIndex + 4);
            
            if (pagePhotos.length === 0) return; // 如果没有照片就跳过
            
            console.log(`--- 处理第${pageIndex + 1}页，包含${pagePhotos.length}张照片 ---`);
            
            const page = {
                id: `ai_page_${pageIndex}`,
                theme: design.theme || 'daily',
                elements: []
            };

            // 创建空间占用追踪器
            const spaceTracker = this.createSpaceTracker(canvasWidth, canvasHeight);

            // 添加背景元素
            if (design.background) {
                page.elements.push({
                    type: 'background',
                    id: `bg_${pageIndex}`,
                    backgroundType: design.background.type || 'gradient',
                    colors: design.background.colors || ['#f8f9fa', '#e9ecef'],
                    direction: design.background.direction || '45deg',
                    x: 0,
                    y: 0,
                    width: canvasWidth,
                    height: canvasHeight,
                    opacity: 1,
                    scale: 1,
                    rotation: 0
                });
            }

            // 添加照片 - 使用优化的布局验证
            const photoElements = [];
            if (aiPage.photoLayouts && Array.isArray(aiPage.photoLayouts)) {
                aiPage.photoLayouts.forEach((layout, layoutIndex) => {
                    if (layoutIndex < pagePhotos.length) {
                        const photo = pagePhotos[layoutIndex];
                        const photoElement = {
                            type: 'photo',
                            id: `photo_${photo.id}_${pageIndex}`,
                            src: photo.src,
                            x: this.validateCoordinate(layout.x, 20, canvasWidth - 380),
                            y: this.validateCoordinate(layout.y, 20, canvasHeight - 285),
                            width: this.validateSize(layout.width, 300, 380),
                            height: this.validateSize(layout.height, 225, 285),
                            rotation: this.validateRotation(layout.rotation, -12, 12),
                            opacity: 1,
                            scale: 1
                        };
                        
                        // 标记照片占用的空间
                        spaceTracker.markOccupied(photoElement.x, photoElement.y, photoElement.width, photoElement.height);
                        photoElements.push(photoElement);
                        page.elements.push(photoElement);
                        
                        console.log(`照片${layoutIndex + 1}: ${photoElement.width}x${photoElement.height} at (${photoElement.x},${photoElement.y})`);
                    }
                });
            }

            // 统计装饰元素数量并验证密度
            let decorationCount = 0;
            if (aiPage.decorations && Array.isArray(aiPage.decorations)) {
                aiPage.decorations.forEach((decoration, index) => {
                    const decorationElement = {
                        type: 'decoration',
                        id: `decoration_${pageIndex}_${index}`,
                        content: decoration.content || '⭐',
                        x: this.validateCoordinate(decoration.x, 0, canvasWidth - 50),
                        y: this.validateCoordinate(decoration.y, 0, canvasHeight - 50),
                        rotation: this.validateRotation(decoration.rotation, -30, 30),
                        opacity: this.validateOpacity(decoration.opacity),
                        scale: this.validateScale(decoration.scale)
                    };
                    
                    page.elements.push(decorationElement);
                    decorationCount++;
                });
            }

            // 统计文字元素数量
            let textCount = 0;
            if (aiPage.textElements && Array.isArray(aiPage.textElements)) {
                aiPage.textElements.forEach((text, index) => {
                    const textElement = {
                        type: 'text',
                        id: `text_${pageIndex}_${index}`,
                        content: text.content || '美好的时光',
                        x: this.validateCoordinate(text.x, 10, canvasWidth - 250),
                        y: this.validateCoordinate(text.y, 10, canvasHeight - 80),
                        rotation: this.validateRotation(text.rotation, -4, 4),
                        opacity: 1,
                        scale: this.validateScale(text.scale),
                        fontSize: text.fontSize || '16px',
                        color: text.color || '#333',
                        fontFamily: text.fontFamily || 'Comic Sans MS, cursive'
                    };
                    
                    page.elements.push(textElement);
                    textCount++;
                });
            }

            // 布局质量评估
            const qualityMetrics = {
                photoCount: photoElements.length,
                decorationCount: decorationCount,
                textCount: textCount,
                canvasUtilization: this.calculateCanvasUtilization(page.elements, canvasWidth, canvasHeight),
                spaceDistribution: this.analyzeSpaceDistribution(page.elements, canvasWidth, canvasHeight)
            };
            
            console.log('布局质量评估:', qualityMetrics);
            
            // 如果布局质量不佳，记录警告
            if (decorationCount < 8) {
                console.warn(`⚠️ 装饰元素过少: ${decorationCount}个 (建议≥10个)`);
            }
            if (textCount < 4) {
                console.warn(`⚠️ 文字元素过少: ${textCount}段 (建议≥5段)`);
            }

            pages.push(page);
        });

        if (pages.length === 0) {
            throw new Error('AI未生成任何有效页面');
        }

        console.log('=== 设计方案处理完成 ===');
        return pages;
    }

    // 创建空间追踪器
    createSpaceTracker(width, height) {
        return {
            occupiedAreas: [],
            markOccupied: function(x, y, w, h) {
                this.occupiedAreas.push({ x, y, width: w, height: h });
            },
            isAreaFree: function(x, y, w, h) {
                return !this.occupiedAreas.some(area =>
                    x < area.x + area.width && x + w > area.x &&
                    y < area.y + area.height && y + h > area.y
                );
            }
        };
    }

    // 计算画布利用率
    calculateCanvasUtilization(elements, canvasWidth, canvasHeight) {
        const totalArea = canvasWidth * canvasHeight;
        let occupiedArea = 0;
        
        elements.forEach(element => {
            if (element.type === 'photo') {
                occupiedArea += element.width * element.height;
            } else if (element.type === 'text') {
                // 估算文字占用面积
                occupiedArea += 200 * 60; // 大概估算
            }
        });
        
        return Math.min(100, (occupiedArea / totalArea * 100));
    }

    // 分析空间分布
    analyzeSpaceDistribution(elements, canvasWidth, canvasHeight) {
        const zones = {
            topLeft: 0, topRight: 0, bottomLeft: 0, bottomRight: 0,
            center: 0, edges: 0
        };
        
        const centerX = canvasWidth / 2;
        const centerY = canvasHeight / 2;
        
        elements.forEach(element => {
            if (element.type === 'background') return;
            
            const x = element.x;
            const y = element.y;
            
            // 判断元素所在区域
            if (x < centerX && y < centerY) zones.topLeft++;
            else if (x >= centerX && y < centerY) zones.topRight++;
            else if (x < centerX && y >= centerY) zones.bottomLeft++;
            else if (x >= centerX && y >= centerY) zones.bottomRight++;
            
            // 判断是否在边缘
            if (x < 50 || x > canvasWidth - 50 || y < 50 || y > canvasHeight - 50) {
                zones.edges++;
            }
            
            // 判断是否在中心区域
            if (Math.abs(x - centerX) < 100 && Math.abs(y - centerY) < 100) {
                zones.center++;
            }
        });
        
        return zones;
    }

    // 验证和修正坐标值 - 支持自定义范围
    validateCoordinate(value, min, max) {
        const num = parseInt(value);
        if (isNaN(num)) {
            // 如果没有提供坐标，在范围内随机生成
            return Math.floor(Math.random() * (max - min) + min);
        }
        const validated = Math.max(min, Math.min(max, num));
        console.log(`坐标验证: ${value} -> ${validated} (范围: ${min}-${max})`);
        return validated;
    }

    // 验证和修正尺寸值 - 支持自定义范围
    validateSize(value, min, max) {
        const num = parseInt(value);
        if (isNaN(num)) {
            // 生成范围内的随机尺寸
            return Math.floor(Math.random() * (max - min) + min);
        }
        const validated = Math.max(min, Math.min(max, num));
        console.log(`尺寸验证: ${value} -> ${validated} (范围: ${min}-${max})`);
        return validated;
    }

    // 验证和修正旋转角度 - 支持自定义范围
    validateRotation(value, minAngle = -15, maxAngle = 15) {
        const num = parseFloat(value);
        if (isNaN(num)) {
            // 在指定范围内生成随机旋转角度
            return Math.random() * (maxAngle - minAngle) + minAngle;
        }
        const validated = Math.max(minAngle, Math.min(maxAngle, num));
        console.log(`旋转验证: ${value}° -> ${validated}° (范围: ${minAngle}°-${maxAngle}°)`);
        return validated;
    }

    // 验证和修正透明度 - 增强控制
    validateOpacity(value) {
        const num = parseFloat(value);
        if (isNaN(num)) {
            // 根据装饰类型生成不同透明度范围
            return 0.5 + Math.random() * 0.4; // 0.5-0.9之间
        }
        const validated = Math.max(0.2, Math.min(1, num));
        console.log(`透明度验证: ${value} -> ${validated.toFixed(2)}`);
        return validated;
    }

    // 验证和修正缩放值 - 增强控制
    validateScale(value) {
        const num = parseFloat(value);
        if (isNaN(num)) {
            // 生成有层次的缩放值
            const scaleTiers = [0.6, 0.8, 1.0, 1.2, 1.5];
            return scaleTiers[Math.floor(Math.random() * scaleTiers.length)];
        }
        const validated = Math.max(0.4, Math.min(2.0, num));
        console.log(`缩放验证: ${value} -> ${validated.toFixed(2)}`);
        return validated;
    }

    // 新增：验证文字内容长度和格式
    validateTextContent(content) {
        if (!content || typeof content !== 'string') {
            return '美好的时光\n值得珍藏';
        }
        
        // 确保有换行符，如果太长则添加换行
        let validatedContent = content.trim();
        if (validatedContent.length > 35 && !validatedContent.includes('\n')) {
            // 在中间位置添加换行
            const midPoint = Math.floor(validatedContent.length / 2);
            const breakPoint = validatedContent.lastIndexOf(' ', midPoint) ||
                             validatedContent.lastIndexOf('，', midPoint) ||
                             validatedContent.lastIndexOf('。', midPoint) || midPoint;
            validatedContent = validatedContent.slice(0, breakPoint) + '\n' + validatedContent.slice(breakPoint);
        }
        
        console.log(`文字内容验证: "${content}" -> "${validatedContent}"`);
        return validatedContent;
    }

    // 新增：验证装饰元素内容
    validateDecorationContent(content) {
        if (!content || typeof content !== 'string') {
            const defaultDecorations = ['⭐', '💫', '✨', '🌟', '💝', '🎈', '🌸', '🦋'];
            return defaultDecorations[Math.floor(Math.random() * defaultDecorations.length)];
        }
        return content;
    }


    // 获取默认照片布局
    getDefaultPhotoLayout(index, totalPhotos) {
        const layouts = {
            1: [{ x: 300, y: 200, width: 200, height: 150 }],
            2: [
                { x: 100, y: 150, width: 180, height: 120 },
                { x: 400, y: 200, width: 180, height: 120 }
            ],
            3: [
                { x: 50, y: 50, width: 150, height: 100 },
                { x: 400, y: 80, width: 150, height: 100 },
                { x: 200, y: 300, width: 150, height: 100 }
            ],
            4: [
                { x: 50, y: 50, width: 140, height: 100 },
                { x: 400, y: 50, width: 140, height: 100 },
                { x: 50, y: 300, width: 140, height: 100 },
                { x: 400, y: 300, width: 140, height: 100 }
            ]
        };

        const layoutSet = layouts[Math.min(totalPhotos, 4)] || layouts[4];
        return layoutSet[index] || layoutSet[0];
    }


    // 生成背景样式
    async generateBackground(theme, mood) {
        try {
            const systemPrompt = `你是一个专业的UI设计师。请根据主题和心情为手账生成合适的背景样式。

返回JSON格式，包含以下字段：
- type: "gradient" | "pattern" | "solid"
- colors: 颜色数组
- direction: 渐变方向（如果是gradient）
- pattern: 图案描述（如果是pattern）

请确保背景适合作为手账底色，不会干扰前景内容的可读性。`;

            const userPrompt = `主题: ${theme}
心情: ${mood}

请生成适合的背景样式JSON。`;

            const messages = [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: userPrompt }
            ];

            const response = await this.sendRequest(messages, {
                maxTokens: 500,
                temperature: 0.6,
                responseFormat: { type: "json_object" }
            });

            const content = response.choices[0].message.content;
            return JSON.parse(content);

        } catch (error) {
            console.error('生成背景失败:', error);
            // 返回默认背景
            return {
                type: 'gradient',
                colors: ['#f8f9fa', '#e9ecef'],
                direction: '45deg'
            };
        }
    }

    // 显示AI错误信息
    showAIError(error) {
        const errorMessage = `
            <div class="ai-error-notification">
                <h4>🤖 AI服务暂时不可用</h4>
                <p>原因: ${error.message}</p>
                <p>已切换到备用布局生成模式</p>
                <button onclick="showConfigModal()">检查AI配置</button>
            </div>
        `;
        
        // 显示错误通知
        const notification = document.createElement('div');
        notification.className = 'error-notification';
        notification.innerHTML = errorMessage;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: #fff3cd;
            border: 1px solid #ffeaa7;
            border-radius: 10px;
            padding: 20px;
            max-width: 400px;
            z-index: 10000;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        `;
        
        document.body.appendChild(notification);
        
        // 5秒后自动删除通知
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 8000);
    }
}

// 创建全局AI服务实例
const aiService = new AzureOpenAIService();

// 导出AI服务
if (typeof window !== 'undefined') {
    window.aiService = aiService;
}