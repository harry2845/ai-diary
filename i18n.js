// Internationalization (i18n) configuration
// 国际化配置文件

const I18N_CONFIG = {
    currentLanguage: localStorage.getItem('app_language') || 'en',
    fallbackLanguage: 'en',
    
    // Language definitions
    languages: {
        en: {
            code: 'en',
            name: 'English',
            nativeName: 'English'
        },
        'zh-CN': {
            code: 'zh-CN',
            name: 'Chinese (Simplified)',
            nativeName: '简体中文'
        }
    },
    
    // Translation strings
    translations: {
        en: {
            // Header
            'app.title': 'AI Photo Journal Creator',
            'app.subtitle': 'Upload photos and let AI create beautiful journals for you',
            
            // Upload Section
            'upload.select_photos': 'Select Your Photos',
            'upload.drag_drop': 'Drag photos here or click to select',
            'upload.select_button': 'Select Photos',
            'upload.selected_photos': 'Selected Photos:',
            'upload.generate_journal': '🪄 Generate Journal',
            
            // Workspace
            'workspace.title': 'Journal Editor',
            'workspace.add_page': '➕ Add Page',
            'workspace.save_page': '💾 Save Current Page',
            'workspace.export_journal': '📤 Export Journal',
            'workspace.restart': '🔄 Restart',
            'workspace.photo_library': '📷 Photo Library',
            
            // Navigation
            'nav.previous': '← Previous',
            'nav.next': 'Next →',
            'nav.page_info': 'Page {current} of {total}',
            
            // Toolbar
            'toolbar.text_tools': '📝 Text Tools',
            'toolbar.add_text': '➕ Add Text',
            'toolbar.text_color': 'Text Color',
            'toolbar.font_size.small': 'Small',
            'toolbar.font_size.medium': 'Medium',
            'toolbar.font_size.large': 'Large',
            'toolbar.font_size.xlarge': 'Extra Large',
            
            'toolbar.decoration_tools': '🎨 Decorations',
            
            'toolbar.brush_tools': '🖌️ Brush Tools',
            'toolbar.brush': '🖌️ Brush',
            'toolbar.brush_active': '🖌️ Exit Brush',
            'toolbar.brush_color': 'Brush Color',
            'toolbar.brush_size': 'Brush Size',
            'toolbar.clear_drawing': '🗑️ Clear Drawing',
            
            // Element Controls
            'controls.title': 'Element Controls',
            'controls.rotate_left': '↺ Rotate Left',
            'controls.rotate_right': '↻ Rotate Right',
            'controls.delete': '🗑️ Delete',
            'controls.opacity': 'Opacity:',
            'controls.size': 'Size:',
            'controls.photo_scale': 'Photo Scale:',
            
            // Loading
            'loading.generating': 'AI is creating your journal...',
            'loading.tip': 'This may take a few seconds',
            'loading.compressing': 'Compressing images...',
            'loading.analyzing': 'AI is analyzing your photos...',
            'loading.rendering': 'Rendering journal...',
            'loading.exporting': 'Exporting journal...',
            'loading.saving': 'Saving page...',
            
            // Default text
            'text.default': 'Click to edit text',
            
            // Messages and Alerts
            'message.no_photos': 'Please upload some photos first!',
            'message.page_saved': 'Page {page} saved!',
            'message.journal_exported': 'Journal exported!',
            'message.confirm_restart': 'Are you sure you want to restart? This will clear all current work.',
            'message.ai_config_required': 'Please configure Azure OpenAI service first!\nClick the "⚙️ AI Config" button to configure.',
            'message.ai_generation_failed': 'AI journal generation failed:\n',
            'message.check_config': '\n\nPlease click "⚙️ AI Config" to check settings.',
            'message.config_incomplete': 'Please check if Azure OpenAI configuration is correct.',
            'message.api_error': 'Please check if API key and endpoint are correct.',
            'message.json_error': 'AI response format error, please try again.',
            'message.processing_error': 'Image processing failed, please check if image format is correct.',
            'message.export_failed': 'Export failed: {error}',
            'message.save_failed': 'Save failed: {error}',
            'message.no_pages_to_export': 'No pages to export!',
            
            // Photo Library
            'photo_library.title': '📷 Photo Library',
            'photo_library.click_to_add': 'Click to add to page',
            
            // Language Settings
            'settings.language': 'Language',
            'settings.select_language': 'Select Language',
            
            // AI Configuration
            'config.title': '🤖 Azure OpenAI Configuration',
            'config.description': 'Please fill in your Azure OpenAI configuration information to enable real AI functionality:',
            'config.endpoint_label': 'Azure OpenAI Endpoint:',
            'config.endpoint_placeholder': 'https://your-resource.openai.azure.com/',
            'config.endpoint_help': 'Your Azure OpenAI resource endpoint URL',
            'config.api_key_label': 'API Key:',
            'config.api_key_placeholder': 'Enter your API key',
            'config.api_key_help': 'Azure OpenAI API key',
            'config.deployment_label': 'Deployment Name:',
            'config.deployment_placeholder': 'gpt-4.1-mini',
            'config.deployment_help': 'Your model deployment name created in Azure',
            'config.test_connection': 'Test Connection',
            'config.save_config': 'Save Configuration',
            'config.help_title': '📚 Configuration Instructions:',
            'config.help_1': 'Requires valid Azure OpenAI subscription',
            'config.help_2': 'Make sure gpt-4.1-mini model is deployed',
            'config.help_3': 'API key needs appropriate access permissions',
            'config.help_4': 'Configuration is saved in browser local storage',
            'config.button': '⚙️ AI Config',
            'config.button_configured': '⚙️ AI Config ✅',
            'config.testing': '🔄 Testing connection...',
            'config.success': '✅ Connection successful! AI service is available.',
            'config.saved': '✅ Configuration saved!',
            'config.error_fill_all': 'Please fill in all required configuration items',
            'config.error_connection': '❌ Connection failed: ',
            'config.error_save': 'Failed to save configuration: ',
            
            // Journal Templates
            'template.travel.text': [
                "Today's journey was unforgettable...",
                "In this beautiful place, I felt...",
                "What impressed me most about this trip was...",
                "Time with friends is always wonderful",
                "The scenery here is absolutely beautiful!",
                "Recording this special moment"
            ],
            'template.daily.text': [
                "Today is a beautiful day",
                "Little happiness in life",
                "Cherish every moment",
                "Learned something new today",
                "Grateful for the beauty in life",
                "Recording today's mood"
            ],
            'template.memories.text': [
                "Those beautiful memories",
                "Time flies, but these moments are forever treasured",
                "Time spent with important people",
                "These photos carry our stories",
                "Every photo has its story",
                "Memories are the most precious treasure"
            ]
        },
        
        'zh-CN': {
            // Header
            'app.title': 'AI 手账创作工具',
            'app.subtitle': '上传照片，让AI为您创作美丽的手账',
            
            // Upload Section
            'upload.select_photos': '选择您的照片',
            'upload.drag_drop': '拖拽照片到这里或点击选择',
            'upload.select_button': '选择照片',
            'upload.selected_photos': '已选择的照片:',
            'upload.generate_journal': '🪄 生成手账',
            
            // Workspace
            'workspace.title': '手账编辑器',
            'workspace.add_page': '➕ 新增页面',
            'workspace.save_page': '💾 保存当前页',
            'workspace.export_journal': '📤 导出手账',
            'workspace.restart': '🔄 重新开始',
            'workspace.photo_library': '📷 照片库',
            
            // Navigation
            'nav.previous': '← 上一页',
            'nav.next': '下一页 →',
            'nav.page_info': '第 {current} 页 / 共 {total} 页',
            
            // Toolbar
            'toolbar.text_tools': '📝 文字工具',
            'toolbar.add_text': '➕ 添加文字',
            'toolbar.text_color': '文字颜色',
            'toolbar.font_size.small': '小号',
            'toolbar.font_size.medium': '中号',
            'toolbar.font_size.large': '大号',
            'toolbar.font_size.xlarge': '特大',
            
            'toolbar.decoration_tools': '🎨 装饰配件',
            
            'toolbar.brush_tools': '🖌️ 画笔工具',
            'toolbar.brush': '🖌️ 画笔',
            'toolbar.brush_active': '🖌️ 退出画笔',
            'toolbar.brush_color': '画笔颜色',
            'toolbar.brush_size': '画笔大小',
            'toolbar.clear_drawing': '🗑️ 清除涂鸦',
            
            // Element Controls
            'controls.title': '元素控制',
            'controls.rotate_left': '↺ 左转',
            'controls.rotate_right': '↻ 右转',
            'controls.delete': '🗑️ 删除',
            'controls.opacity': '透明度:',
            'controls.size': '大小:',
            'controls.photo_scale': '照片缩放:',
            
            // Loading
            'loading.generating': 'AI正在为您创作手账...',
            'loading.tip': '这可能需要几秒钟时间',
            'loading.compressing': '正在压缩图片...',
            'loading.analyzing': 'AI正在分析您的照片...',
            'loading.rendering': '正在渲染手账...',
            'loading.exporting': '正在导出手账...',
            'loading.saving': '正在保存页面...',
            
            // Default text
            'text.default': '点击编辑文字',
            
            // Messages and Alerts
            'message.no_photos': '请先上传一些照片！',
            'message.page_saved': '第 {page} 页已保存！',
            'message.journal_exported': '手账已导出！',
            'message.confirm_restart': '确定要重新开始吗？这将清除所有当前的工作。',
            'message.ai_config_required': '请先配置Azure OpenAI服务！\n点击页面上的"⚙️ AI配置"按钮进行配置。',
            'message.ai_generation_failed': 'AI生成手账失败：\n',
            'message.check_config': '\n\n请点击"⚙️ AI配置"检查设置。',
            'message.config_incomplete': '请检查Azure OpenAI配置是否正确。',
            'message.api_error': '请检查API密钥和端点是否正确。',
            'message.json_error': 'AI响应格式错误，请重试。',
            'message.processing_error': '图片处理失败，请检查图片格式是否正确。',
            'message.export_failed': '导出失败：{error}',
            'message.save_failed': '保存失败：{error}',
            'message.no_pages_to_export': '没有页面可以导出！',
            
            // Photo Library
            'photo_library.title': '📷 照片库',
            'photo_library.click_to_add': '点击添加到页面',
            
            // Language Settings
            'settings.language': '语言',
            'settings.select_language': '选择语言',
            
            // AI Configuration
            'config.title': '🤖 Azure OpenAI 配置',
            'config.description': '请填入您的Azure OpenAI配置信息来启用真实的AI功能：',
            'config.endpoint_label': 'Azure OpenAI 端点:',
            'config.endpoint_placeholder': 'https://your-resource.openai.azure.com/',
            'config.endpoint_help': '您的Azure OpenAI资源端点URL',
            'config.api_key_label': 'API 密钥:',
            'config.api_key_placeholder': '输入您的API密钥',
            'config.api_key_help': 'Azure OpenAI的API密钥',
            'config.deployment_label': '部署名称:',
            'config.deployment_placeholder': 'gpt-4.1-mini',
            'config.deployment_help': '您在Azure中创建的模型部署名称',
            'config.test_connection': '测试连接',
            'config.save_config': '保存配置',
            'config.help_title': '📚 配置说明:',
            'config.help_1': '需要有效的Azure OpenAI订阅',
            'config.help_2': '确保已部署gpt-4.1-mini模型',
            'config.help_3': 'API密钥需要有相应的访问权限',
            'config.help_4': '配置保存在浏览器本地存储中',
            'config.button': '⚙️ AI配置',
            'config.button_configured': '⚙️ AI配置 ✅',
            'config.testing': '🔄 测试连接中...',
            'config.success': '✅ 连接成功！AI服务可用。',
            'config.saved': '✅ 配置已保存！',
            'config.error_fill_all': '请填写所有必需的配置项',
            'config.error_connection': '❌ 连接失败: ',
            'config.error_save': '保存配置失败: ',
            
            // Journal Templates
            'template.travel.text': [
                "今天的旅程让人难忘...",
                "在这个美丽的地方，我感受到了...",
                "这次旅行最让我印象深刻的是...",
                "和朋友们一起的时光总是那么美好",
                "这里的风景真的太美了！",
                "记录下这个特殊的时刻"
            ],
            'template.daily.text': [
                "今天是美好的一天",
                "生活中的小确幸",
                "珍惜当下的每一刻",
                "今天学到了新的东西",
                "感恩生活中的美好",
                "记录今天的心情"
            ],
            'template.memories.text': [
                "那些美好的回忆",
                "时光荏苒，但这些时刻永远珍藏",
                "和重要的人一起度过的时光",
                "这些照片承载着我们的故事",
                "每一张照片都有它的故事",
                "回忆是最珍贵的财富"
            ]
        }
    }
};

// I18n utility functions
class I18n {
    constructor() {
        this.currentLanguage = I18N_CONFIG.currentLanguage;
        this.translations = I18N_CONFIG.translations;
        this.languages = I18N_CONFIG.languages;
    }
    
    // Get translated text
    t(key, params = {}) {
        const translation = this.translations[this.currentLanguage] || this.translations[I18N_CONFIG.fallbackLanguage];
        let text = translation[key] || key;
        
        // Replace parameters in text
        Object.keys(params).forEach(param => {
            text = text.replace(new RegExp(`{${param}}`, 'g'), params[param]);
        });
        
        return text;
    }
    
    // Set language
    setLanguage(languageCode) {
        if (this.translations[languageCode]) {
            this.currentLanguage = languageCode;
            localStorage.setItem('app_language', languageCode);
            this.updatePageLanguage();
            this.updateUI();
        }
    }
    
    // Get current language
    getCurrentLanguage() {
        return this.currentLanguage;
    }
    
    // Get available languages
    getLanguages() {
        return this.languages;
    }
    
    // Update page language attribute
    updatePageLanguage() {
        document.documentElement.lang = this.currentLanguage;
    }
    
    // Update all UI text elements
    updateUI() {
        // Update elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            element.textContent = this.t(key);
        });
        
        // Update elements with data-i18n-title attribute
        document.querySelectorAll('[data-i18n-title]').forEach(element => {
            const key = element.getAttribute('data-i18n-title');
            element.title = this.t(key);
        });
        
        // Update elements with data-i18n-placeholder attribute
        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            element.placeholder = this.t(key);
        });
        
        // Custom updates for specific elements
        this.updatePageNavigation();
        this.updateSpecialElements();
    }
    
    // Update page navigation text
    updatePageNavigation() {
        if (typeof currentJournal !== 'undefined' && currentJournal.length > 0) {
            const pageInfo = document.getElementById('pageInfo');
            if (pageInfo && typeof currentPage !== 'undefined') {
                pageInfo.textContent = this.t('nav.page_info', {
                    current: currentPage + 1,
                    total: currentJournal.length
                });
            }
        }
    }
    
    // Update special elements that need custom handling
    updateSpecialElements() {
        // Update brush button text based on mode
        const brushBtn = document.getElementById('brushBtn');
        if (brushBtn && typeof brushMode !== 'undefined') {
            brushBtn.textContent = brushMode ? this.t('toolbar.brush_active') : this.t('toolbar.brush');
        }
    }
    
    // Get template text for AI prompts
    getTemplateText(theme) {
        const key = `template.${theme}.text`;
        return this.t(key) || [];
    }
    
    // Get language for AI prompts (always use English for AI communication)
    getAILanguage() {
        return this.currentLanguage;
    }
    
    // Get language name for display
    getLanguageName(code) {
        return this.languages[code]?.nativeName || code;
    }
}

// Create global i18n instance
const i18n = new I18n();

// Initialize i18n when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    i18n.updatePageLanguage();
    i18n.updateUI();
});