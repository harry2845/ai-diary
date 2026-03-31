// Global variables
let uploadedPhotos = [];
let currentJournal = [];
let currentPage = 0;
let selectedElement = null;
let isDragging = false;
let dragOffset = { x: 0, y: 0 };

// AI prompts and templates for journal generation
const journalTemplates = {
    travel: {
        decorations: ['✈️', '🗺️', '📍', '🎒', '🏔️', '🌊', '🌺', '⭐', '🌙', '☀️']
    },
    daily: {
        decorations: ['💝', '🌸', '🦋', '🌈', '💫', '🎈', '🎀', '🌻', '🍃', '💖']
    },
    memories: {
        decorations: ['📷', '💕', '🎭', '🎪', '🎨', '🎼', '📚', '🌙', '⭐', '💫']
    }
};

// Language management
function changeLanguage(languageCode) {
    if (typeof i18n !== 'undefined') {
        i18n.setLanguage(languageCode);
        // Update specific UI elements that need custom handling
        updatePageNavigation(); // Make sure page navigation is updated
        updateBrushButtonText(); // Update brush button text
    }
}

// Initialize language selector
function initializeLanguageSelector() {
    const languageSelect = document.getElementById('languageSelect');
    if (languageSelect && typeof i18n !== 'undefined') {
        languageSelect.value = i18n.getCurrentLanguage();
    }
}

// Update brush button text based on current mode
function updateBrushButtonText() {
    if (typeof i18n !== 'undefined' && typeof brushMode !== 'undefined') {
        const brushBtn = document.getElementById('brushBtn');
        if (brushBtn) {
            brushBtn.textContent = brushMode ? i18n.t('toolbar.brush_active') : i18n.t('toolbar.brush');
        }
    }
}

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupEventListeners();
    setupDragAndDrop();
    initializeLanguageSelector();
}

function setupEventListeners() {
    const fileInput = document.getElementById('fileInput');
    const uploadArea = document.getElementById('uploadArea');
    const uploadBtn = document.getElementById('uploadBtn');
    
    fileInput.addEventListener('change', handleFileSelect);
    
    // 添加点击事件监听器到上传区域和按钮
    uploadArea.addEventListener('click', (e) => {
        // 如果点击的是按钮，不要重复触发
        if (e.target === uploadBtn) return;
        fileInput.click();
    });
    
    uploadBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        fileInput.click();
    });
    
    // Canvas event listeners
    const canvas = document.getElementById('canvas');
    canvas.addEventListener('mousedown', handleCanvasMouseDown);
    canvas.addEventListener('mousemove', handleCanvasMouseMove);
    canvas.addEventListener('mouseup', handleCanvasMouseUp);
    
    // Prevent default drag behavior on images
    canvas.addEventListener('dragstart', (e) => e.preventDefault());
}

function setupDragAndDrop() {
    const uploadArea = document.getElementById('uploadArea');
    
    uploadArea.addEventListener('dragover', handleDragOver);
    uploadArea.addEventListener('drop', handleDrop);
    uploadArea.addEventListener('dragenter', handleDragEnter);
    uploadArea.addEventListener('dragleave', handleDragLeave);
}

function handleDragOver(e) {
    e.preventDefault();
}

function handleDragEnter(e) {
    e.preventDefault();
    e.target.closest('.upload-area').classList.add('dragover');
}

function handleDragLeave(e) {
    e.preventDefault();
    if (!e.target.closest('.upload-area').contains(e.relatedTarget)) {
        e.target.closest('.upload-area').classList.remove('dragover');
    }
}

function handleDrop(e) {
    e.preventDefault();
    e.target.closest('.upload-area').classList.remove('dragover');
    
    const files = Array.from(e.dataTransfer.files);
    const imageFiles = files.filter(file => file.type.startsWith('image/'));
    
    if (imageFiles.length > 0) {
        processFiles(imageFiles);
    }
}

function handleFileSelect(e) {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
        processFiles(files);
    }
    // 清空input值，确保同一文件可以再次选择
    e.target.value = '';
}

function processFiles(files) {
    files.forEach(file => {
        const reader = new FileReader();
        reader.onload = function(e) {
            const photoData = {
                id: Date.now() + Math.random(),
                name: file.name,
                src: e.target.result,
                file: file
            };
            uploadedPhotos.push(photoData);
            updatePhotosPreview();
        };
        reader.readAsDataURL(file);
    });
}

function updatePhotosPreview() {
    const photosPreview = document.getElementById('photosPreview');
    const photosGrid = document.getElementById('photosGrid');
    
    if (uploadedPhotos.length > 0) {
        photosPreview.classList.add('show');
        
        photosGrid.innerHTML = uploadedPhotos.map(photo => `
            <div class="photo-item">
                <img src="${photo.src}" alt="${photo.name}">
                <button class="photo-remove" onclick="removePhoto('${photo.id}')">×</button>
            </div>
        `).join('');
    } else {
        photosPreview.classList.remove('show');
    }
}

function removePhoto(photoId) {
    uploadedPhotos = uploadedPhotos.filter(photo => photo.id != photoId);
    updatePhotosPreview();
}

async function generateJournal() {
    if (uploadedPhotos.length === 0) {
        alert(i18n.t('message.no_photos'));
        return;
    }
    
    // 显示加载状态
    showLoading(true, i18n.t('loading.compressing'));
    
    try {
        // 分析照片并获取AI设计
        const aiResult = await analyzePhotosAndGenerateLayout();
        
        // 更新加载状态
        showLoading(true, i18n.t('loading.rendering'));
        
        // 切换到工作区视图
        document.getElementById('uploadSection').style.display = 'none';
        document.getElementById('workspaceSection').style.display = 'block';
        
        // 等待画布完全显示后再处理设计
        setTimeout(() => {
            // 现在画布已经显示，可以获取真实尺寸并处理设计
            const journalData = processAIDesignWithRealCanvasSize(aiResult.aiDesign, aiResult.photos);
            
            currentJournal = journalData;
            currentPage = 0;
            
            // 初始化画笔功能
            initializeDrawingCanvas();
            
            // 渲染第一页
            renderCurrentPage();
            updatePageNavigation();
            
            // 添加工具栏尺寸调试信息
            logToolbarDimensions();
            
            console.log('手账生成完成！');
            showLoading(false);
        }, 100); // 等待100ms确保画布完全显示
        
    } catch (error) {
        console.error('生成手账时出错:', error);
        showLoading(false);
        // 错误处理已在analyzePhotosAndGenerateLayout中完成
    }
}

// 在画布显示后处理AI设计
function processAIDesignWithRealCanvasSize(design, photos) {
    const canvas = document.getElementById('canvas');
    const rect = canvas.getBoundingClientRect();
    const canvasWidth = Math.floor(rect.width) || canvas.offsetWidth || 800;
    const canvasHeight = Math.floor(rect.height) || canvas.offsetHeight || 600;
    
    console.log('=== 使用真实画布尺寸处理AI设计 ===');
    console.log(`真实画布尺寸: ${canvasWidth} x ${canvasHeight}`);
    
    // 现在使用真实画布尺寸处理设计
    return window.aiService.processJournalDesign(design, photos, canvasWidth, canvasHeight);
}

async function analyzePhotosAndGenerateLayout() {
    // 强制要求AI配置
    if (!AI_CONFIG || !AI_CONFIG.isConfigured()) {
        alert(i18n.t('message.ai_config_required'));
        throw new Error('Azure OpenAI configuration incomplete');
    }

    if (!window.aiService) {
        throw new Error('AI服务未初始化');
    }

    console.log('使用Azure OpenAI生成手账布局...');
    
    try {
        // 更新加载状态为AI分析
        showLoading(true, i18n.t('loading.analyzing'));
        
        const result = await window.aiService.analyzePhotosAndGenerateJournal(uploadedPhotos);
        console.log('AI生成的手账数据:', result);
        return result;
    } catch (error) {
        console.error('AI布局生成失败:', error);
        
        // 显示详细错误信息给用户
        let errorMessage = i18n.t('message.ai_generation_failed');
        
        if (error.message.includes('配置未完成') || error.message.includes('configuration incomplete')) {
            errorMessage += i18n.t('message.config_incomplete');
        } else if (error.message.includes('API错误') || error.message.includes('API error')) {
            errorMessage += i18n.t('message.api_error');
        } else if (error.message.includes('JSON')) {
            errorMessage += i18n.t('message.json_error');
        } else if (error.message.includes('处理失败') || error.message.includes('processing failed')) {
            errorMessage += i18n.t('message.processing_error');
        } else {
            errorMessage += error.message;
        }
        
        errorMessage += i18n.t('message.check_config');
        
        alert(errorMessage);
        throw error;
    }
}

function determineTheme(photos) {
    // Simple theme determination logic
    // In a real app, this would use image recognition AI
    const themes = ['travel', 'daily', 'memories'];
    return themes[Math.floor(Math.random() * themes.length)];
}

function generatePhotoPositions(count) {
    const positions = [];
    const canvasWidth = 800;
    const canvasHeight = 600;
    const margin = 50;
    
    switch (count) {
        case 1:
            positions.push({
                x: canvasWidth / 2 - 150,
                y: canvasHeight / 2 - 150,
                width: 300,
                height: 200
            });
            break;
        case 2:
            positions.push(
                { x: margin, y: canvasHeight / 2 - 100, width: 250, height: 200 },
                { x: canvasWidth - margin - 250, y: canvasHeight / 2 - 100, width: 250, height: 200 }
            );
            break;
        case 3:
            positions.push(
                { x: margin, y: margin, width: 200, height: 150 },
                { x: canvasWidth - margin - 200, y: margin, width: 200, height: 150 },
                { x: canvasWidth / 2 - 100, y: canvasHeight - margin - 150, width: 200, height: 150 }
            );
            break;
        case 4:
            positions.push(
                { x: margin, y: margin, width: 180, height: 120 },
                { x: canvasWidth - margin - 180, y: margin, width: 180, height: 120 },
                { x: margin, y: canvasHeight - margin - 120, width: 180, height: 120 },
                { x: canvasWidth - margin - 180, y: canvasHeight - margin - 120, width: 180, height: 120 }
            );
            break;
        default:
            for (let i = 0; i < count; i++) {
                positions.push({
                    x: Math.random() * (canvasWidth - 200) + 50,
                    y: Math.random() * (canvasHeight - 150) + 50,
                    width: 150,
                    height: 100
                });
            }
    }
    
    return positions;
}

function renderCurrentPage() {
    const canvas = document.getElementById('canvas');
    const page = currentJournal[currentPage];
    
    if (!page) return;
    
    // 添加画布尺寸验证日志
    if (!page._verified) {
        const rect = canvas.getBoundingClientRect();
        const realWidth = Math.floor(rect.width) || canvas.offsetWidth;
        const realHeight = Math.floor(rect.height) || canvas.offsetHeight;
        
        console.log('=== 渲染阶段画布尺寸验证 ===');
        console.log(`真实画布尺寸: ${realWidth} x ${realHeight}`);
        console.log('页面元素预览:', page.elements.map(el => ({
            type: el.type,
            id: el.id,
            x: el.x,
            y: el.y,
            width: el.width,
            height: el.height
        })));
        
        page._verified = true;
    }
    
    canvas.innerHTML = '';
    
    // 首先处理背景元素
    const backgroundElement = page.elements.find(el => el.type === 'background');
    if (backgroundElement) {
        applyBackgroundToCanvas(canvas, backgroundElement);
    }
    
    // 然后渲染其他元素（按z-index排序）
    const otherElements = page.elements.filter(el => el.type !== 'background');
    otherElements.sort((a, b) => (a.zIndex || 0) - (b.zIndex || 0));
    
    otherElements.forEach(element => {
        const elementDiv = createElementDiv(element);
        canvas.appendChild(elementDiv);
    });
}

// 应用背景到画布
function applyBackgroundToCanvas(canvas, backgroundElement) {
    const { backgroundType, colors, direction } = backgroundElement;
    
    // 重置背景
    canvas.style.background = '';
    canvas.style.backgroundColor = '';
    
    switch (backgroundType) {
        case 'gradient':
            if (colors && colors.length >= 2) {
                canvas.style.background = `linear-gradient(${direction || '45deg'}, ${colors.join(', ')})`;
            }
            break;
        case 'solid':
            if (colors && colors.length > 0) {
                canvas.style.backgroundColor = colors[0];
            }
            break;
        default:
            // 保持默认的格子背景
            break;
    }
}

function createElementDiv(element) {
    const div = document.createElement('div');
    div.className = 'draggable-element';
    div.id = element.id;
    div.style.left = element.x + 'px';
    div.style.top = element.y + 'px';
    div.style.transform = `rotate(${element.rotation}deg) scale(${element.scale})`;
    div.style.opacity = element.opacity;
    
    switch (element.type) {
        case 'photo':
            div.innerHTML = `<img src="${element.src}" alt="Photo">`;
            div.style.width = element.width + 'px';
            div.style.height = element.height + 'px';
            break;
        case 'text':
            div.className += ' text-element';
            // 处理换行符：将\n转换为<br>标签
            div.innerHTML = element.content.replace(/\n/g, '<br>');
            div.style.fontSize = element.fontSize;
            div.style.color = element.color;
            div.style.fontFamily = element.fontFamily;
            div.contentEditable = true;
            
            // 添加双击编辑功能
            div.addEventListener('dblclick', function(e) {
                e.stopPropagation();
                this.focus();
                // 选中所有文本
                const range = document.createRange();
                range.selectNodeContents(this);
                const selection = window.getSelection();
                selection.removeAllRanges();
                selection.addRange(range);
            });
            
            // 添加编辑完成处理
            div.addEventListener('blur', function() {
                const page = currentJournal[currentPage];
                const element = page.elements.find(el => el.id === this.id);
                if (element) {
                    // 将<br>标签转换回\n换行符
                    element.content = this.innerHTML.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]*>/g, '');
                }
            });
            
            break;
        case 'decoration':
            div.className += ' decoration';
            div.innerHTML = element.content;
            break;
    }
    
    return div;
}

function handleCanvasMouseDown(e) {
    const element = e.target.closest('.draggable-element');
    if (!element) {
        selectElement(null);
        return;
    }
    
    selectElement(element);
    isDragging = true;
    
    const rect = element.getBoundingClientRect();
    const canvasRect = document.getElementById('canvas').getBoundingClientRect();
    
    dragOffset.x = e.clientX - rect.left;
    dragOffset.y = e.clientY - rect.top;
    
    e.preventDefault();
}

function handleCanvasMouseMove(e) {
    if (!isDragging || !selectedElement) return;
    
    const canvasRect = document.getElementById('canvas').getBoundingClientRect();
    const x = e.clientX - canvasRect.left - dragOffset.x;
    const y = e.clientY - canvasRect.top - dragOffset.y;
    
    selectedElement.style.left = Math.max(0, Math.min(x, canvasRect.width - selectedElement.offsetWidth)) + 'px';
    selectedElement.style.top = Math.max(0, Math.min(y, canvasRect.height - selectedElement.offsetHeight)) + 'px';
    
    updateElementData();
}

function handleCanvasMouseUp(e) {
    isDragging = false;
}

function selectElement(element) {
    // Remove selection from previous element
    if (selectedElement) {
        selectedElement.classList.remove('selected');
    }
    
    selectedElement = element;
    
    if (element) {
        element.classList.add('selected');
        showElementControls(true);
        updateControlValues();
    } else {
        showElementControls(false);
    }
}

function showElementControls(show) {
    const controls = document.getElementById('elementControls');
    controls.style.display = show ? 'block' : 'none';
}

function updateControlValues() {
    if (!selectedElement) return;
    
    const transform = selectedElement.style.transform;
    const scaleMatch = transform.match(/scale\(([\d.]+)\)/);
    const scale = scaleMatch ? parseFloat(scaleMatch[1]) * 100 : 100;
    
    document.getElementById('opacitySlider').value = selectedElement.style.opacity * 100;
    document.getElementById('scaleSlider').value = scale;
}

function updateElementData() {
    if (!selectedElement) return;
    
    const page = currentJournal[currentPage];
    const elementId = selectedElement.id;
    const element = page.elements.find(el => el.id === elementId);
    
    if (element) {
        element.x = parseInt(selectedElement.style.left);
        element.y = parseInt(selectedElement.style.top);
    }
}

function rotateElement(degrees) {
    if (!selectedElement) return;
    
    const currentTransform = selectedElement.style.transform;
    const currentRotation = currentTransform.match(/rotate\(([-\d.]+)deg\)/);
    const rotation = currentRotation ? parseFloat(currentRotation[1]) + degrees : degrees;
    
    const scaleMatch = currentTransform.match(/scale\(([\d.]+)\)/);
    const scale = scaleMatch ? scaleMatch[1] : '1';
    
    selectedElement.style.transform = `rotate(${rotation}deg) scale(${scale})`;
    
    // Update data
    const page = currentJournal[currentPage];
    const element = page.elements.find(el => el.id === selectedElement.id);
    if (element) {
        element.rotation = rotation;
    }
}

function updateOpacity(value) {
    if (!selectedElement) return;
    
    const opacity = value / 100;
    selectedElement.style.opacity = opacity;
    
    // Update data
    const page = currentJournal[currentPage];
    const element = page.elements.find(el => el.id === selectedElement.id);
    if (element) {
        element.opacity = opacity;
    }
}

function updateScale(value) {
    if (!selectedElement) return;
    
    const scale = value / 100;
    const currentTransform = selectedElement.style.transform;
    const rotationMatch = currentTransform.match(/rotate\(([-\d.]+)deg\)/);
    const rotation = rotationMatch ? rotationMatch[1] : '0';
    
    selectedElement.style.transform = `rotate(${rotation}deg) scale(${scale})`;
    
    // Update data
    const page = currentJournal[currentPage];
    const element = page.elements.find(el => el.id === selectedElement.id);
    if (element) {
        element.scale = scale;
    }
}

function deleteElement() {
    if (!selectedElement) return;
    
    const elementId = selectedElement.id;
    selectedElement.remove();
    
    // Remove from data
    const page = currentJournal[currentPage];
    page.elements = page.elements.filter(el => el.id !== elementId);
    
    selectElement(null);
}

function updatePageNavigation() {
    const pageInfo = document.getElementById('pageInfo');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (pageInfo && typeof i18n !== 'undefined') {
        pageInfo.textContent = i18n.t('nav.page_info', {
            current: currentPage + 1,
            total: currentJournal.length
        });
    }
    
    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = currentPage === currentJournal.length - 1;
}

function previousPage() {
    if (currentPage > 0) {
        currentPage--;
        renderCurrentPage();
        updatePageNavigation();
        selectElement(null);
    }
}

function nextPage() {
    if (currentPage < currentJournal.length - 1) {
        currentPage++;
        renderCurrentPage();
        updatePageNavigation();
        selectElement(null);
    }
}

function addNewPage() {
    const newPage = {
        id: `page_${Date.now()}`,
        theme: 'daily',
        elements: []
    };
    
    currentJournal.push(newPage);
    currentPage = currentJournal.length - 1;
    renderCurrentPage();
    updatePageNavigation();
    selectElement(null);
}

async function savePage() {
    // Save current page as image
    const canvas = document.getElementById('canvas');
    
    try {
        // Show loading state
        showLoading(true, i18n.t('loading.saving') || 'Saving page...');
        
        // Configure html2canvas options for better quality
        const options = {
            backgroundColor: '#ffffff',
            scale: 2, // Higher resolution
            useCORS: true,
            allowTaint: true,
            width: canvas.offsetWidth,
            height: canvas.offsetHeight,
            scrollX: 0,
            scrollY: 0
        };
        
        // Capture the canvas area
        const canvasElement = await html2canvas(canvas, options);
        
        // Convert to blob for better file handling
        canvasElement.toBlob((blob) => {
            if (blob) {
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                
                // Generate filename with timestamp
                const now = new Date();
                const timestamp = now.toISOString().slice(0, 19).replace(/[:-]/g, '');
                link.download = `journal_page_${currentPage + 1}_${timestamp}.png`;
                link.href = url;
                
                // Trigger download
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                
                // Clean up
                URL.revokeObjectURL(url);
                
                showLoading(false);
                alert(i18n.t('message.page_saved', { page: currentPage + 1 }));
            } else {
                throw new Error('Failed to create image blob');
            }
        }, 'image/png', 0.95);
        
    } catch (error) {
        console.error('Save failed:', error);
        showLoading(false);
        alert(i18n.t('message.save_failed') || 'Save failed: ' + error.message);
    }
}

async function exportJournal() {
    // Export all journal pages as a zip file
    if (!currentJournal || currentJournal.length === 0) {
        alert(i18n.t('message.no_pages_to_export') || 'No pages to export!');
        return;
    }
    
    try {
        // Show loading state
        showLoading(true, i18n.t('loading.exporting') || 'Exporting journal...');
        
        // Import JSZip dynamically
        if (typeof JSZip === 'undefined') {
            // Load JSZip library if not already loaded
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';
            script.onload = () => exportAllPages();
            document.head.appendChild(script);
        } else {
            await exportAllPages();
        }
        
    } catch (error) {
        console.error('Export failed:', error);
        showLoading(false);
        alert(i18n.t('message.export_failed', { error: error.message }) || 'Export failed: ' + error.message);
    }
}

async function exportAllPages() {
    try {
        const zip = new JSZip();
        const canvas = document.getElementById('canvas');
        const originalPage = currentPage;
        
        // Configure html2canvas options for better quality
        const options = {
            backgroundColor: '#ffffff',
            scale: 2, // Higher resolution
            useCORS: true,
            allowTaint: true,
            width: canvas.offsetWidth,
            height: canvas.offsetHeight,
            scrollX: 0,
            scrollY: 0
        };
        
        // Generate images for all pages
        for (let i = 0; i < currentJournal.length; i++) {
            // Switch to page i
            currentPage = i;
            renderCurrentPage();
            
            // Wait a bit for page to render
            await new Promise(resolve => setTimeout(resolve, 500));
            
            // Capture the page
            const canvasElement = await html2canvas(canvas, options);
            
            // Convert to blob and add to zip
            const blob = await new Promise(resolve => {
                canvasElement.toBlob(resolve, 'image/png', 0.95);
            });
            
            if (blob) {
                const arrayBuffer = await blob.arrayBuffer();
                zip.file(`page_${i + 1}.png`, arrayBuffer);
            }
        }
        
        // Generate zip file
        const zipBlob = await zip.generateAsync({ type: 'blob' });
        
        // Create download link
        const url = URL.createObjectURL(zipBlob);
        const link = document.createElement('a');
        
        // Generate filename with timestamp
        const now = new Date();
        const timestamp = now.toISOString().slice(0, 19).replace(/[:-]/g, '');
        link.download = `journal_complete_${timestamp}.zip`;
        link.href = url;
        
        // Trigger download
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Clean up
        URL.revokeObjectURL(url);
        
        // Restore original page
        currentPage = originalPage;
        renderCurrentPage();
        
        showLoading(false);
        alert(i18n.t('message.journal_exported'));
        
    } catch (error) {
        console.error('Export failed:', error);
        showLoading(false);
        alert(i18n.t('message.export_failed', { error: error.message }) || 'Export failed: ' + error.message);
    }
}

function resetApp() {
    if (confirm(i18n.t('message.confirm_restart'))) {
        uploadedPhotos = [];
        currentJournal = [];
        currentPage = 0;
        selectedElement = null;
        
        document.getElementById('uploadSection').style.display = 'block';
        document.getElementById('workspaceSection').style.display = 'none';
        
        updatePhotosPreview();
        document.getElementById('fileInput').value = '';
    }
}

function showLoading(show, message) {
    // Use default message if none provided
    if (!message && typeof i18n !== 'undefined') {
        message = i18n.t('loading.generating');
    } else if (!message) {
        message = 'AI is creating your journal...';
    }
    const overlay = document.getElementById('loadingOverlay');
    
    if (show) {
        const loadingText = overlay.querySelector('.loading-content p');
        if (loadingText) {
            loadingText.textContent = message;
        }
        overlay.style.display = 'flex';
    } else {
        overlay.style.display = 'none';
    }
}

// Handle text editing
document.addEventListener('blur', function(e) {
    if (e.target.classList.contains('text-element')) {
        const page = currentJournal[currentPage];
        const element = page.elements.find(el => el.id === e.target.id);
        if (element) {
            // 将<br>标签转换回\n换行符
            element.content = e.target.innerHTML.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]*>/g, '');
        }
    }
}, true);

// 处理文字输入时的回车键
document.addEventListener('keydown', function(e) {
    if (e.target.classList.contains('text-element') && e.key === 'Enter') {
        e.preventDefault();
        // 在光标位置插入<br>标签
        const selection = window.getSelection();
        const range = selection.getRangeAt(0);
        const br = document.createElement('br');
        range.insertNode(br);
        range.setStartAfter(br);
        range.setEndAfter(br);
        selection.removeAllRanges();
        selection.addRange(range);
    }
}, true);

// Prevent default context menu on canvas
document.getElementById('canvas').addEventListener('contextmenu', function(e) {
    e.preventDefault();
});

// === 新增功能：文字编辑、装饰配件、画笔工具 ===

// 画笔工具相关变量
let brushMode = false;
let isDrawing = false;
let drawingCanvas = null;
let drawingContext = null;

// 初始化画笔功能
function initializeDrawingCanvas() {
    drawingCanvas = document.getElementById('drawingCanvas');
    const canvas = document.getElementById('canvas');
    
    // 设置绘图画布尺寸
    drawingCanvas.width = canvas.offsetWidth;
    drawingCanvas.height = canvas.offsetHeight;
    
    drawingContext = drawingCanvas.getContext('2d');
    drawingContext.lineCap = 'round';
    drawingContext.lineJoin = 'round';
    
    setupDrawingEvents();
}

// 设置绘图事件监听
function setupDrawingEvents() {
    drawingCanvas.addEventListener('mousedown', startDrawing);
    drawingCanvas.addEventListener('mousemove', draw);
    drawingCanvas.addEventListener('mouseup', stopDrawing);
    drawingCanvas.addEventListener('mouseout', stopDrawing);
    
    // 触摸事件支持
    drawingCanvas.addEventListener('touchstart', handleTouch);
    drawingCanvas.addEventListener('touchmove', handleTouch);
    drawingCanvas.addEventListener('touchend', stopDrawing);
}

// 切换画笔模式
function toggleBrushMode() {
    brushMode = !brushMode;
    const brushBtn = document.getElementById('brushBtn');
    
    if (brushMode) {
        brushBtn.classList.add('active');
        brushBtn.textContent = i18n.t('toolbar.brush_active');
        drawingCanvas.classList.add('brush-active');
        // 取消选中当前元素
        selectElement(null);
    } else {
        brushBtn.classList.remove('active');
        brushBtn.textContent = i18n.t('toolbar.brush');
        drawingCanvas.classList.remove('brush-active');
    }
}

// 开始绘画
function startDrawing(e) {
    if (!brushMode) return;
    
    isDrawing = true;
    const rect = drawingCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    drawingContext.beginPath();
    drawingContext.moveTo(x, y);
    
    // 设置画笔样式
    const color = document.getElementById('brushColorPicker').value;
    const size = document.getElementById('brushSizeSlider').value;
    drawingContext.strokeStyle = color;
    drawingContext.lineWidth = size;
}

// 绘画过程
function draw(e) {
    if (!brushMode || !isDrawing) return;
    
    const rect = drawingCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    drawingContext.lineTo(x, y);
    drawingContext.stroke();
}

// 停止绘画
function stopDrawing() {
    if (!brushMode) return;
    isDrawing = false;
    
    // 绘画结束后保存画布内容到页面数据
    saveDrawingToPage();
}

// 处理触摸事件
function handleTouch(e) {
    e.preventDefault();
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent(e.type === 'touchstart' ? 'mousedown' :
                                     e.type === 'touchmove' ? 'mousemove' : 'mouseup', {
        clientX: touch.clientX,
        clientY: touch.clientY
    });
    
    if (e.type === 'touchstart') startDrawing(mouseEvent);
    else if (e.type === 'touchmove') draw(mouseEvent);
}

// 清除涂鸦
function clearDrawing() {
    if (drawingContext) {
        drawingContext.clearRect(0, 0, drawingCanvas.width, drawingCanvas.height);
        // 清除后也要保存到页面数据
        saveDrawingToPage();
    }
}

// 保存画布内容到页面数据
function saveDrawingToPage() {
    if (!drawingCanvas || !currentJournal[currentPage]) return;
    
    const page = currentJournal[currentPage];
    const drawingDataURL = drawingCanvas.toDataURL();
    
    // 查找是否已存在drawing元素
    let drawingElement = page.elements.find(el => el.type === 'drawing');
    
    if (drawingElement) {
        // 更新现有的绘画元素
        drawingElement.src = drawingDataURL;
    } else {
        // 创建新的绘画元素
        drawingElement = {
            type: 'drawing',
            id: `drawing_${Date.now()}`,
            src: drawingDataURL,
            x: 0,
            y: 0,
            width: drawingCanvas.width,
            height: drawingCanvas.height,
            rotation: 0,
            opacity: 1,
            scale: 1,
            zIndex: 10 // 绘画层在最上面
        };
        page.elements.push(drawingElement);
    }
}

// 从页面数据恢复画布内容
function restoreDrawingFromPage() {
    const page = currentJournal[currentPage];
    if (!page || !drawingContext) return;
    
    const drawingElement = page.elements.find(el => el.type === 'drawing');
    if (drawingElement && drawingElement.src) {
        const img = new Image();
        img.onload = function() {
            // 清除画布然后绘制保存的内容
            drawingContext.clearRect(0, 0, drawingCanvas.width, drawingCanvas.height);
            drawingContext.drawImage(img, 0, 0);
        };
        img.src = drawingElement.src;
    } else {
        // 没有保存的绘画内容，清除画布
        drawingContext.clearRect(0, 0, drawingCanvas.width, drawingCanvas.height);
    }
}

// 添加文字元素
function addTextElement() {
    const canvas = document.getElementById('canvas');
    const page = currentJournal[currentPage];
    
    if (!page) return;
    
    const textElement = {
        type: 'text',
        id: `text_${Date.now()}`,
        content: i18n.t('text.default'),
        x: Math.random() * (canvas.offsetWidth - 150) + 20,
        y: Math.random() * (canvas.offsetHeight - 50) + 20,
        rotation: 0,
        opacity: 1,
        scale: 1,
        fontSize: document.getElementById('fontSizeSelect').value,
        color: document.getElementById('textColorPicker').value,
        fontFamily: 'Comic Sans MS, cursive'
    };
    
    page.elements.push(textElement);
    renderCurrentPage();
}

// 添加装饰元素
function addDecoration(emoji) {
    const canvas = document.getElementById('canvas');
    const page = currentJournal[currentPage];
    
    if (!page) return;
    
    const decorationElement = {
        type: 'decoration',
        id: `decoration_${Date.now()}`,
        content: emoji,
        x: Math.random() * (canvas.offsetWidth - 60) + 20,
        y: Math.random() * (canvas.offsetHeight - 60) + 20,
        rotation: Math.random() * 30 - 15, // -15 到 +15 度随机旋转
        opacity: 0.8 + Math.random() * 0.2, // 0.8 到 1.0 透明度
        scale: 0.8 + Math.random() * 0.4 // 0.8 到 1.2 缩放
    };
    
    page.elements.push(decorationElement);
    renderCurrentPage();
}

// 更新选中文字的样式
function updateSelectedTextStyle() {
    if (!selectedElement || !selectedElement.classList.contains('text-element')) {
        return;
    }
    
    const fontSize = document.getElementById('fontSizeSelect').value;
    const color = document.getElementById('textColorPicker').value;
    
    selectedElement.style.fontSize = fontSize;
    selectedElement.style.color = color;
    
    // 更新数据
    const page = currentJournal[currentPage];
    const element = page.elements.find(el => el.id === selectedElement.id);
    if (element) {
        element.fontSize = fontSize;
        element.color = color;
    }
}

// 在页面初始化时设置画布
document.addEventListener('DOMContentLoaded', function() {
    // 延迟初始化画笔功能，等待DOM完全加载
    setTimeout(() => {
        if (document.getElementById('drawingCanvas')) {
            initializeDrawingCanvas();
        }
    }, 100);
});

// 在切换页面时重新初始化画布
function reinitializeCanvas() {
    if (drawingCanvas) {
        const canvas = document.getElementById('canvas');
        drawingCanvas.width = canvas.offsetWidth;
        drawingCanvas.height = canvas.offsetHeight;
    }
}

// 修改现有的 renderCurrentPage 函数，在最后调用画布重新初始化和恢复绘画内容
const originalRenderCurrentPage = renderCurrentPage;
renderCurrentPage = function() {
    originalRenderCurrentPage.call(this);
    // 重新初始化画布尺寸
    setTimeout(() => {
        reinitializeCanvas();
        // 恢复保存的绘画内容
        restoreDrawingFromPage();
    }, 50);
};

// === 工具栏尺寸调试函数 ===
function logToolbarDimensions() {
    console.log('=== 🔧 工具栏尺寸和位置调试信息 ===');
    
    // 获取工具栏容器
    const toolbar = document.querySelector('.toolbar');
    if (!toolbar) {
        console.log('❌ 工具栏容器未找到');
        return;
    }
    
    const toolbarRect = toolbar.getBoundingClientRect();
    console.log('📏 工具栏容器尺寸:');
    console.log(`  宽度: ${Math.round(toolbarRect.width)}px`);
    console.log(`  高度: ${Math.round(toolbarRect.height)}px`);
    console.log(`  位置: (${Math.round(toolbarRect.left)}, ${Math.round(toolbarRect.top)})`);
    
    // 获取所有工具部分
    const toolSections = document.querySelectorAll('.tool-section');
    console.log(`\n🔨 工具部分数量: ${toolSections.length}`);
    
    toolSections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        const toolbarRect = toolbar.getBoundingClientRect();
        
        // 计算相对于工具栏的位置
        const relativeLeft = rect.left - toolbarRect.left;
        const relativeTop = rect.top - toolbarRect.top;
        
        console.log(`\n📐 工具部分 ${index + 1}:`);
        console.log(`  宽度: ${Math.round(rect.width)}px`);
        console.log(`  高度: ${Math.round(rect.height)}px`);
        console.log(`  绝对位置: (${Math.round(rect.left)}, ${Math.round(rect.top)})`);
        console.log(`  相对工具栏位置: (${Math.round(relativeLeft)}, ${Math.round(relativeTop)})`);
        
        // 检查是否有重叠和详细间距分析
        if (index > 0) {
            const prevSection = toolSections[index - 1];
            const prevRect = prevSection.getBoundingClientRect();
            const gap = rect.left - prevRect.right;
            
            console.log(`  📏 与前一个工具的间距分析:`);
            console.log(`    前一个工具右边界: ${Math.round(prevRect.right)}`);
            console.log(`    当前工具左边界: ${Math.round(rect.left)}`);
            console.log(`    实际间距: ${Math.round(gap)}px`);
            
            if (gap < 0) {
                console.log(`    ⚠️  重叠: ${Math.abs(Math.round(gap))}px`);
            } else {
                console.log(`    ✅ 正常间距`);
            }
            
            // 检查是否有内部padding影响
            const prevStyle = window.getComputedStyle(prevSection);
            const currentStyle = window.getComputedStyle(section);
            
            console.log(`  🔍 内部样式检查:`);
            console.log(`    前一个工具的padding-right: ${prevStyle.paddingRight}`);
            console.log(`    前一个工具的margin-right: ${prevStyle.marginRight}`);
            console.log(`    当前工具的padding-left: ${currentStyle.paddingLeft}`);
            console.log(`    当前工具的margin-left: ${currentStyle.marginLeft}`);
        }
        
        // 显示工具部分内容
        const title = section.querySelector('h5');
        if (title) {
            console.log(`  标题: "${title.textContent}"`);
        }
        
        // 显示CSS样式信息
        const computedStyle = window.getComputedStyle(section);
        console.log(`  CSS属性:`);
        console.log(`    min-width: ${computedStyle.minWidth}`);
        console.log(`    max-width: ${computedStyle.maxWidth}`);
        console.log(`    flex: ${computedStyle.flex}`);
        console.log(`    display: ${computedStyle.display}`);
    });
    
    // 检查工具栏总宽度和实际使用空间
    if (toolSections.length > 0) {
        const firstSection = toolSections[0];
        const lastSection = toolSections[toolSections.length - 1];
        const firstRect = firstSection.getBoundingClientRect();
        const lastRect = lastSection.getBoundingClientRect();
        
        const usedWidth = lastRect.right - firstRect.left;
        const availableWidth = toolbarRect.width;
        
        console.log('\n📊 空间利用统计:');
        console.log(`  可用宽度: ${Math.round(availableWidth)}px`);
        console.log(`  已用宽度: ${Math.round(usedWidth)}px`);
        console.log(`  剩余空间: ${Math.round(availableWidth - usedWidth)}px`);
        
        if (usedWidth > availableWidth) {
            console.log(`  ❌ 超出容器: 超出 ${Math.round(usedWidth - availableWidth)}px`);
        } else {
            console.log(`  ✅ 空间充足`);
        }
    }
    
    console.log('=== 调试信息结束 ===\n');
    
    // 专门调试装饰配件的详细尺寸
    logDecorationPaletteDimensions();
}

// === 装饰配件详细尺寸调试 ===
function logDecorationPaletteDimensions() {
    console.log('=== 🎨 装饰配件详细尺寸调试 ===');
    
    const decorationPalette = document.querySelector('.decoration-palette');
    if (!decorationPalette) {
        console.log('❌ 装饰配件容器未找到');
        return;
    }
    
    const paletteRect = decorationPalette.getBoundingClientRect();
    const computedStyle = window.getComputedStyle(decorationPalette);
    
    console.log('📦 装饰配件容器:');
    console.log(`  实际宽度: ${Math.round(paletteRect.width)}px`);
    console.log(`  实际高度: ${Math.round(paletteRect.height)}px`);
    console.log(`  CSS max-width: ${computedStyle.maxWidth}`);
    console.log(`  CSS width: ${computedStyle.width}`);
    console.log(`  CSS grid-template-columns: ${computedStyle.gridTemplateColumns}`);
    console.log(`  CSS gap: ${computedStyle.gap}`);
    
    // 获取所有装饰按钮
    const decorationBtns = decorationPalette.querySelectorAll('.decoration-btn');
    console.log(`\n🎯 装饰按钮数量: ${decorationBtns.length}`);
    
    if (decorationBtns.length > 0) {
        // 分析第一行的按钮
        const firstRowBtns = [];
        let currentTop = null;
        
        decorationBtns.forEach((btn, index) => {
            const btnRect = btn.getBoundingClientRect();
            const btnTop = Math.round(btnRect.top);
            
            if (currentTop === null) {
                currentTop = btnTop;
            }
            
            if (btnTop === currentTop) {
                firstRowBtns.push({btn, rect: btnRect, index});
            }
        });
        
        console.log(`\n📏 第一行按钮分析 (共${firstRowBtns.length}个):`);
        
        firstRowBtns.forEach(({btn, rect, index}) => {
            const btnStyle = window.getComputedStyle(btn);
            console.log(`  按钮 ${index + 1}:`);
            console.log(`    实际宽度: ${Math.round(rect.width)}px`);
            console.log(`    实际高度: ${Math.round(rect.height)}px`);
            console.log(`    CSS min-height: ${btnStyle.minHeight}`);
            console.log(`    CSS padding: ${btnStyle.padding}`);
            console.log(`    CSS border: ${btnStyle.border}`);
            console.log(`    位置: (${Math.round(rect.left)}, ${Math.round(rect.top)})`);
        });
        
        // 计算行数
        const uniqueTops = [...new Set(Array.from(decorationBtns).map(btn =>
            Math.round(btn.getBoundingClientRect().top)
        ))];
        console.log(`\n📊 网格布局统计:`);
        console.log(`  总行数: ${uniqueTops.length}`);
        console.log(`  每行按钮数: ${Math.round(decorationBtns.length / uniqueTops.length)}`);
        
        // 计算理论宽度和实际宽度对比
        if (firstRowBtns.length > 0) {
            const firstBtn = firstRowBtns[0];
            const lastBtn = firstRowBtns[firstRowBtns.length - 1];
            const usedWidth = lastBtn.rect.right - firstBtn.rect.left;
            const containerWidth = paletteRect.width;
            
            console.log(`\n🔍 宽度对比:`);
            console.log(`  容器宽度: ${Math.round(containerWidth)}px`);
            console.log(`  按钮占用宽度: ${Math.round(usedWidth)}px`);
            console.log(`  剩余空间: ${Math.round(containerWidth - usedWidth)}px`);
            
            // 计算理论按钮宽度
            const gap = parseFloat(computedStyle.gap) || 6;
            const theoreticalBtnWidth = (containerWidth - (firstRowBtns.length - 1) * gap) / firstRowBtns.length;
            console.log(`  理论按钮宽度: ${Math.round(theoreticalBtnWidth)}px`);
            console.log(`  实际按钮宽度: ${Math.round(firstBtn.rect.width)}px`);
            console.log(`  间距设置: ${gap}px`);
        }
    }
    
    console.log('=== 装饰配件调试结束 ===\n');
}
// === 照片素材库功能 ===

// 切换照片素材库显示状态
function togglePhotoLibrary() {
    const panel = document.getElementById('photoLibraryPanel');
    if (panel.style.display === 'none') {
        panel.style.display = 'block';
        populatePhotoLibrary();
    } else {
        panel.style.display = 'none';
    }
}

// 填充照片素材库
function populatePhotoLibrary() {
    const grid = document.getElementById('photoLibraryGrid');
    
    if (uploadedPhotos.length === 0) {
        grid.innerHTML = '<p style="text-align: center; color: #666; grid-column: 1/-1;">No photos available</p>';
        return;
    }
    
    grid.innerHTML = uploadedPhotos.map(photo => `
        <div class="library-photo-item" onclick="addPhotoToPage('${photo.id}')" title="${i18n.t('photo_library.click_to_add')}">
            <img src="${photo.src}" alt="${photo.name}">
        </div>
    `).join('');
}

// 添加照片到当前页面
function addPhotoToPage(photoId) {
    const photo = uploadedPhotos.find(p => p.id == photoId);
    if (!photo || !currentJournal[currentPage]) return;
    
    const canvas = document.getElementById('canvas');
    const page = currentJournal[currentPage];
    
    // 创建新的照片元素
    const photoElement = {
        type: 'photo',
        id: `photo_${Date.now()}`,
        src: photo.src,
        x: Math.random() * (canvas.offsetWidth - 200) + 20,
        y: Math.random() * (canvas.offsetHeight - 150) + 20,
        width: 200,
        height: 150,
        rotation: 0,
        opacity: 1,
        scale: 1,
        photoScale: 1 // 照片专用缩放属性
    };
    
    page.elements.push(photoElement);
    renderCurrentPage();
    
    // 自动选中新添加的照片
    setTimeout(() => {
        const addedElement = document.getElementById(photoElement.id);
        if (addedElement) {
            selectElement(addedElement);
        }
    }, 100);
}

// 更新照片缩放
function updatePhotoScale(value) {
    if (!selectedElement || !selectedElement.querySelector('img')) return;
    
    const scale = value / 100;
    const img = selectedElement.querySelector('img');
    const scaleValue = document.getElementById('photoScaleValue');
    
    // 更新显示的缩放值
    if (scaleValue) {
        scaleValue.textContent = Math.round(value) + '%';
    }
    
    // 应用缩放到图片
    img.style.transform = `scale(${scale})`;
    img.style.transformOrigin = 'center center';
    
    // 更新数据
    const page = currentJournal[currentPage];
    const element = page.elements.find(el => el.id === selectedElement.id);
    if (element) {
        element.photoScale = scale;
    }
}

// 修改selectElement函数以显示照片专用控制
const originalSelectElement = selectElement;
selectElement = function(element) {
    originalSelectElement.call(this, element);
    
    const photoControls = document.getElementById('photoControls');
    const photoScaleSlider = document.getElementById('photoScaleSlider');
    const photoScaleValue = document.getElementById('photoScaleValue');
    
    if (element && element.querySelector('img')) {
        // 显示照片专用控制
        photoControls.style.display = 'block';
        
        // 获取当前照片缩放值
        const page = currentJournal[currentPage];
        const elementData = page.elements.find(el => el.id === element.id);
        const currentPhotoScale = elementData ? (elementData.photoScale || 1) : 1;
        
        photoScaleSlider.value = currentPhotoScale * 100;
        photoScaleValue.textContent = Math.round(currentPhotoScale * 100) + '%';
    } else {
        // 隐藏照片专用控制
        photoControls.style.display = 'none';
    }
};

// 修改createElementDiv函数以应用照片缩放
const originalCreateElementDiv = createElementDiv;
createElementDiv = function(element) {
    const div = originalCreateElementDiv.call(this, element);
    
    // 如果是照片元素且有photoScale属性，应用缩放
    if (element.type === 'photo' && element.photoScale && element.photoScale !== 1) {
        const img = div.querySelector('img');
        if (img) {
            img.style.transform = `scale(${element.photoScale})`;
            img.style.transformOrigin = 'center center';
        }
    }
    
    return div;
};