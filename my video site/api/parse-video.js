// Vercel Serverless Function
export default function handler(req, res) {
    // 设置 CORS 头
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    // 处理 OPTIONS 请求
    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }
    
    const { url: videoUrl } = req.query;
    
    if (!videoUrl) {
        return res.status(400).json({ 
            error: '缺少 url 参数',
            supported: ['YouTube', 'Bilibili']
        });
    }
    
    try {
        const result = parseVideoUrl(videoUrl);
        
        if (!result.platform || !result.videoId) {
            return res.status(400).json({ 
                error: '不支持的视频链接格式',
                supported: ['YouTube', 'Bilibili']
            });
        }
        
        // 设置缓存
        res.setHeader('Cache-Control', 'public, max-age=3600');
        return res.status(200).json(result);
        
    } catch (error) {
        return res.status(500).json({ 
            error: '解析失败',
            message: error.message 
        });
    }
}

function parseVideoUrl(videoUrl) {
    let platform = '';
    let videoId = '';
    let embedUrl = '';
    let title = '';
    
    // YouTube 解析（支持多种格式）
    if (videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be')) {
        platform = 'youtube';
        
        // 标准格式: https://www.youtube.com/watch?v=VIDEO_ID
        if (videoUrl.includes('v=')) {
            videoId = videoUrl.split('v=')[1]?.split('&')[0];
        } 
        // 短链接: https://youtu.be/VIDEO_ID
        else if (videoUrl.includes('youtu.be/')) {
            videoId = videoUrl.split('youtu.be/')[1]?.split('?')[0];
        }
        // 嵌入格式: https://www.youtube.com/embed/VIDEO_ID
        else if (videoUrl.includes('/embed/')) {
            videoId = videoUrl.split('/embed/')[1]?.split('?')[0];
        }
        
        embedUrl = `https://www.youtube.com/embed/${videoId}`;
    } 
    // Bilibili 解析（支持 BV 和 av 号）
    else if (videoUrl.includes('bilibili.com') || videoUrl.includes('b23.tv')) {
        platform = 'bilibili';
        
        // BV 号格式: https://www.bilibili.com/video/BV1xx411c7XZ
        const bvMatch = videoUrl.match(/[\/\?]([Bb][Vv][A-Za-z0-9]+)/);
        if (bvMatch) {
            videoId = bvMatch[1];
            embedUrl = `https://player.bilibili.com/player.html?bvid=${videoId}&high_quality=1`;
        } 
        // av 号格式: https://www.bilibili.com/video/av170001
        else {
            const avMatch = videoUrl.match(/[\/\?]av(\d+)/);
            if (avMatch) {
                videoId = `av${avMatch[1]}`;
                embedUrl = `https://player.bilibili.com/player.html?aid=${avMatch[1]}&high_quality=1`;
            }
        }
    }
    
    return { 
        platform, 
        videoId, 
        embedUrl,
        originalUrl: videoUrl,
        timestamp: new Date().toISOString()
    };
}