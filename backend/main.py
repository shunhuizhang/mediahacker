from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel
from bilibili_scraper import scrape_video, get_trending_videos, get_partitions
from prompt_assembler import assemble_prompt
import os

app = FastAPI(title="视频分析提示词工具", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DIST_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "dist")

if os.path.exists(DIST_DIR):
    app.mount("/assets", StaticFiles(directory=os.path.join(DIST_DIR, "assets")), name="assets")

class VideoRequest(BaseModel):
    url: str
    template: str = 'default'
    lang: str = 'zh'

class AnalysisResponse(BaseModel):
    success: bool
    video_data: dict = None
    prompt: str = None
    error: str = None

@app.get("/")
def read_root():
    index_path = os.path.join(DIST_DIR, "index.html")
    if os.path.exists(index_path):
        return FileResponse(index_path)
    return {"message": "视频分析提示词工具 API"}

@app.post("/api/analyze", response_model=AnalysisResponse)
def analyze_video(request: VideoRequest):
    video_data = scrape_video(request.url)
    
    if 'error' in video_data:
        raise HTTPException(status_code=400, detail=video_data['error'])
    
    prompt = assemble_prompt(video_data, request.template, request.lang)
    
    return {
        'success': True,
        'video_data': video_data,
        'prompt': prompt,
    }

@app.get("/api/templates")
def get_templates(lang: str = Query('zh', description='Language code')):
    if lang == 'en':
        return {
            'templates': [
                {'id': 'default', 'name': 'Comprehensive Analysis', 'description': 'Comprehensive analysis of video content, audience, highlights and improvement suggestions'},
                {'id': 'copywriting', 'name': 'Copywriting', 'description': 'Create copy in similar video style'},
                {'id': 'marketing', 'name': 'Marketing', 'description': 'Create video marketing promotion plan'},
                {'id': 'summary', 'name': 'Summary', 'description': 'Concise summary of video core content'},
            ]
        }
    return {
        'templates': [
            {'id': 'default', 'name': '综合分析', 'description': '全面分析视频内容、受众、亮点和改进建议'},
            {'id': 'copywriting', 'name': '文案创作', 'description': '模仿视频风格创作同类主题文案'},
            {'id': 'marketing', 'name': '营销推广', 'description': '制定视频营销推广方案'},
            {'id': 'summary', 'name': '内容总结', 'description': '简洁总结视频核心内容'},
        ]
    }

@app.get("/api/trending")
def get_trending(rid: int = Query(0, description='分区ID'), limit: int = Query(20, description='返回数量')):
    videos = get_trending_videos(rid=rid, limit=limit)
    return {'videos': videos}

@app.get("/api/partitions")
def get_partitions_api():
    partitions = get_partitions()
    return {'partitions': partitions}

@app.get("/{full_path:path}")
def catch_all(full_path: str):
    index_path = os.path.join(DIST_DIR, "index.html")
    if os.path.exists(index_path):
        return FileResponse(index_path)
    raise HTTPException(status_code=404, detail="Page not found")

if __name__ == '__main__':
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)