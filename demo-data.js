// Demo data for testing the AI journal application
// This file contains sample journal layouts and can be used for development/testing

const demoJournalData = {
    // Sample journal pages with different themes
    travelJournal: [
        {
            id: "demo_travel_page_1",
            theme: "travel",
            elements: [
                {
                    type: "photo",
                    id: "demo_photo_1",
                    src: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iIzg3Q0VFQiIvPgo8dGV4dCB4PSI1MCUiIHk9IjUwJSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE4IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPuaaguS+i+eFlOeJhzE8L3RleHQ+Cjwvc3ZnPg==",
                    x: 50,
                    y: 50,
                    width: 250,
                    height: 180,
                    rotation: -2,
                    opacity: 1,
                    scale: 1
                },
                {
                    type: "photo",
                    id: "demo_photo_2",
                    src: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjE1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iIzk4RkI5OCIvPgo8dGV4dCB4PSI1MCUiIHk9IjUwJSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE2IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPuaaguS+i+eFlOeJhzI8L3RleHQ+Cjwvc3ZnPg==",
                    x: 400,
                    y: 100,
                    width: 200,
                    height: 150,
                    rotation: 3,
                    opacity: 1,
                    scale: 1
                },
                {
                    type: "text",
                    id: "demo_text_1",
                    content: "今天的旅程让人难忘，\n山海之间的美景让人沉醉！",
                    x: 350,
                    y: 300,
                    rotation: -1,
                    opacity: 1,
                    scale: 1,
                    fontSize: "18px",
                    color: "#2c3e50",
                    fontFamily: "Comic Sans MS, cursive"
                },
                {
                    type: "decoration",
                    id: "demo_decoration_1",
                    content: "✈️",
                    x: 320,
                    y: 80,
                    rotation: 15,
                    opacity: 0.8,
                    scale: 1.2
                },
                {
                    type: "decoration",
                    id: "demo_decoration_2",
                    content: "🗺️",
                    x: 80,
                    y: 280,
                    rotation: -10,
                    opacity: 0.7,
                    scale: 1
                },
                {
                    type: "decoration",
                    id: "demo_decoration_3",
                    content: "⭐",
                    x: 150,
                    y: 20,
                    rotation: 0,
                    opacity: 0.9,
                    scale: 0.8
                }
            ]
        }
    ],
    
    dailyJournal: [
        {
            id: "demo_daily_page_1",
            theme: "daily",
            elements: [
                {
                    type: "photo",
                    id: "demo_daily_photo_1",
                    src: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iI0ZGQjZDMSIvPgo8dGV4dCB4PSI1MCUiIHk9IjUwJSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE2IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPuaXpeW4uOeFlOeJhzwvdGV4dD4KPC9zdmc+",
                    x: 100,
                    y: 100,
                    width: 200,
                    height: 200,
                    rotation: 0,
                    opacity: 1,
                    scale: 1
                },
                {
                    type: "text",
                    id: "demo_daily_text_1",
                    content: "今天是美好的一天\n☀️",
                    x: 400,
                    y: 150,
                    rotation: 0,
                    opacity: 1,
                    scale: 1,
                    fontSize: "20px",
                    color: "#e91e63",
                    fontFamily: "Comic Sans MS, cursive"
                },
                {
                    type: "decoration",
                    id: "demo_daily_decoration_1",
                    content: "🌸",
                    x: 350,
                    y: 80,
                    rotation: 0,
                    opacity: 0.8,
                    scale: 1.5
                },
                {
                    type: "decoration",
                    id: "demo_daily_decoration_2",
                    content: "💖",
                    x: 500,
                    y: 250,
                    rotation: 20,
                    opacity: 0.7,
                    scale: 1.2
                }
            ]
        }
    ],
    
    // Sample photo data for testing upload functionality
    samplePhotos: [
        {
            id: "sample_1",
            name: "travel_photo_1.jpg",
            src: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0iZ3JhZDEiIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjEwMCUiPgo8c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojNGY4NGY0O3N0b3Atb3BhY2l0eToxIiAvPgo8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiM4NmU1ZmY7c3RvcC1vcGFjaXR5OjEiIC8+CjwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmFkMSkiLz4KPHN2ZyB4PSI1MCIgeT0iNTAiIHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIj4KPHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iNjAlIiBmaWxsPSIjODdDRUVCIi8+CjxyZWN0IHk9IjYwJSIgd2lkdGg9IjEwMCUiIGhlaWdodD0iNDAlIiBmaWxsPSIjOThGQjk4Ii8+CjxjaXJjbGUgY3g9IjI1MCIgY3k9IjUwIiByPSIzMCIgZmlsbD0iI0ZGRDcwMCIvPgo8cG9seWdvbiBwb2ludHM9IjUwLDE1MCA5MCwxMjAgMTMwLDE1MCA5MCwxODAiIGZpbGw9IiM0Q0FGNTAKCZ8L3BvbHlnb24+Cjxwb2x5Z29uIHBvaW50cz0iMjAwLDE0MCAyNDAsMTEwIDI4MCwxNDAgMjQwLDE3MCIgZmlsbD0iIzRDQUY1MCIvPgo8L3N2Zz4KPHR0ZXh0IHg9IjUwJSIgeT0iODUlIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj7mlL3npLrml4XooYznhafnibcKM6L3RleHQ+Cjwvc3ZnPg=="
        },
        {
            id: "sample_2",
            name: "daily_photo_1.jpg",
            src: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGRlZnM+CjxyYWRpYWxHcmFkaWVudCBpZD0iZ3JhZDIiIGN4PSI1MCUiIGN5PSI1MCUiIHI9IjUwJSI+CjxzdG9wIG9mZnNldD0iMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiNmZmY7c3RvcC1vcGFjaXR5OjEiIC8+CjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6I2ZmYjZjMTtzdG9wLW9wYWNpdHk6MSIgLz4KPC9yYWRpYWxHcmFkaWVudD4KPC9kZWZzPgo8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyYWQyKSIvPgo8Y2lyY2xlIGN4PSIyMDAiIGN5PSIxNTAiIHI9IjgwIiBmaWxsPSIjZmY2YmI2IiBvcGFjaXR5PSIwLjciLz4KPHN2ZyB4PSIxNTAiIHk9IjEwMCIgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiPgo8dGV4dCB4PSI1MCUiIHk9IjUwJSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjQwIiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+8J+MuDwvdGV4dD4KPC9zdmc+Cjx0ZXh0IHg9IjUwJSIgeT0iODUlIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjAiIGZpbGw9IiNmZjZiYjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiPuaXpeW4uOeUn+a0u+eFp+eJhzwvdGV4dD4KPC9zdmc+"
        },
        {
            id: "sample_3",
            name: "memory_photo_1.jpg",
            src: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0iZ3JhZDMiIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjAlIj4KPHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6IzY2N2VlYTtzdG9wLW9wYWNpdHk6MSIgLz4KPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdHlsZT0ic3RvcC1jb2xvcjojNzY0YmEyO3N0b3Atb3BhY2l0eToxIiAvPgo8L2xpbmVhckdyYWRpZW50Pgo8L2RlZnM+CjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JhZDMpIi8+CjxzdmcgeD0iNTAiIHk9IjUwIiB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCI+CjxyZWN0IHdpZHRoPSI2MCUiIGhlaWdodD0iNzAlIiBmaWxsPSIjZmZmIiBvcGFjaXR5PSIwLjkiIHJ4PSIxMCIvPgo8cmVjdCB4PSI0MCUiIHk9IjIwJSIgd2lkdGg9IjYwJSIgaGVpZ2h0PSI3MCUiIGZpbGw9IiNmZmYiIG9wYWNpdHk9IjAuOCIgcng9IjEwIi8+CjxyZWN0IHg9IjIwJSIgeT0iMTAlIiB3aWR0aD0iNjAlIiBoZWlnaHQ9IjcwJSIgZmlsbD0iI2ZmZiIgb3BhY2l0eT0iMC43IiByeD0iMTAiLz4KPC9zdmc+Cjx0ZXh0IHg9IjUwJSIgeT0iODUlIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjAiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj7nvo7lpb3lm57lv4bnhafnibcg8J+QtzwvdGV4dD4KPC9zdmc+"
        }
    ]
};

// Function to load demo data into the application
function loadDemoData(type = 'travel') {
    console.log('Loading demo data:', type);
    
    // Load sample photos
    if (demoJournalData.samplePhotos) {
        uploadedPhotos = [...demoJournalData.samplePhotos];
        updatePhotosPreview();
    }
    
    // Load demo journal
    let demoJournal;
    switch (type) {
        case 'travel':
            demoJournal = demoJournalData.travelJournal;
            break;
        case 'daily':
            demoJournal = demoJournalData.dailyJournal;
            break;
        default:
            demoJournal = demoJournalData.travelJournal;
    }
    
    if (demoJournal && demoJournal.length > 0) {
        currentJournal = [...demoJournal];
        currentPage = 0;
        
        // Switch to workspace view
        document.getElementById('uploadSection').style.display = 'none';
        document.getElementById('workspaceSection').style.display = 'block';
        
        // Render the first page
        renderCurrentPage();
        updatePageNavigation();
        
        console.log('Demo data loaded successfully');
    }
}

// Function to create demo control panel
function createDemoControls() {
    const demoPanel = document.createElement('div');
    demoPanel.id = 'demoPanel';
    demoPanel.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(0,0,0,0.8);
        color: white;
        padding: 15px;
        border-radius: 10px;
        z-index: 1000;
        font-family: Arial, sans-serif;
        font-size: 14px;
    `;
    
    demoPanel.innerHTML = `
        <h4 style="margin: 0 0 10px 0;">🧪 演示模式</h4>
        <button onclick="loadDemoData('travel')" style="margin: 2px; padding: 5px 10px; border: none; border-radius: 5px; cursor: pointer;">旅行手账</button><br>
        <button onclick="loadDemoData('daily')" style="margin: 2px; padding: 5px 10px; border: none; border-radius: 5px; cursor: pointer;">日常手账</button><br>
        <button onclick="removeDemoControls()" style="margin: 2px; padding: 5px 10px; border: none; border-radius: 5px; cursor: pointer; background: #ff4444; color: white;">关闭演示</button>
    `;
    
    document.body.appendChild(demoPanel);
}

// Function to remove demo controls
function removeDemoControls() {
    const demoPanel = document.getElementById('demoPanel');
    if (demoPanel) {
        demoPanel.remove();
    }
}

// Auto-initialize demo controls when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Add demo controls after a short delay
    setTimeout(() => {
        if (window.location.search.includes('demo=true') || window.location.hash.includes('demo')) {
            createDemoControls();
        }
    }, 1000);
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = demoJournalData;
}