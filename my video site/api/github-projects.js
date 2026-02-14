// Vercel Serverless Function
export default async function handler(req, res) {
    // 设置 CORS 头
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    // 处理 OPTIONS 请求
    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }
    
    // 从环境变量获取配置
    const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
    const username = process.env.GITHUB_USERNAME || req.query.username || 'KARY';
    
    // 支持查询参数
    const sort = req.query.sort || 'updated';
    const perPage = Math.min(parseInt(req.query.per_page || '10'), 30);
    const type = req.query.type || 'owner';
    
    try {
        const headers = {
            'Accept': 'application/vnd.github.v3+json',
            'User-Agent': 'NextFolio-App'
        };
        
        // 如果有 token 则添加认证
        if (GITHUB_TOKEN) {
            headers['Authorization'] = `token ${GITHUB_TOKEN}`;
        }
        
        const response = await fetch(
            `https://api.github.com/users/${username}/repos?sort=${sort}&per_page=${perPage}&type=${type}`,
            { headers }
        );
        
        if (!response.ok) {
            throw new Error(`GitHub API 错误: ${response.status} ${response.statusText}`);
        }
        
        const repos = await response.json();
        
        // 数据处理和优化
        const processedRepos = repos.map(repo => ({
            id: repo.id,
            name: repo.name,
            full_name: repo.full_name,
            description: repo.description,
            html_url: repo.html_url,
            homepage: repo.homepage,
            stargazers_count: repo.stargazers_count,
            forks_count: repo.forks_count,
            language: repo.language,
            topics: repo.topics || [],
            created_at: repo.created_at,
            updated_at: repo.updated_at,
            pushed_at: repo.pushed_at,
            size: repo.size,
            open_issues_count: repo.open_issues_count,
            license: repo.license?.name || null,
            visibility: repo.visibility
        }));
        
        // 设置缓存
        res.setHeader('Cache-Control', 'public, max-age=300');
        
        return res.status(200).json({
            success: true,
            count: processedRepos.length,
            username: username,
            data: processedRepos
        });
        
    } catch (error) {
        return res.status(500).json({
            success: false,
            error: '获取 GitHub 项目失败',
            message: error.message
        });
    }
}