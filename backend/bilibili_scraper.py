import requests
import re
import json
import hashlib
import urllib.parse

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Referer': 'https://www.bilibili.com/',
    'Accept': 'application/json, text/plain, */*',
    'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
}

wbi_img_key = ""
wbi_sub_key = ""

def get_wbi_keys():
    global wbi_img_key, wbi_sub_key
    try:
        response = requests.get('https://api.bilibili.com/x/web-interface/nav', headers=headers)
        data = response.json()
        if data['code'] == 0 and data['data'].get('wbi_img'):
            img_url = data['data']['wbi_img']['img_url']
            sub_url = data['data']['wbi_img']['sub_url']
            wbi_img_key = re.search(r'/([a-zA-Z0-9]+)\.png', img_url).group(1)
            wbi_sub_key = re.search(r'/([a-zA-Z0-9]+)\.png', sub_url).group(1)
    except Exception:
        wbi_img_key = "img_key"
        wbi_sub_key = "sub_key"

def get_wbi_signature(params):
    mix_key = "".join([chr(x) for x in [119, 51, 104, 52, 107, 98, 56, 107, 115, 104, 98, 52, 107, 98, 56, 107]])
    img_key = wbi_img_key if wbi_img_key else "img_key"
    sub_key = wbi_sub_key if wbi_sub_key else "sub_key"
    
    raw = img_key + sub_key
    s = ''.join(sorted(set(raw)))
    for c in "!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~":
        s = s.replace(c, "")
    
    params = {k: v for k, v in sorted(params.items())}
    params_str = urllib.parse.urlencode(params)
    
    signature_raw = params_str + s
    return hashlib.md5(signature_raw.encode()).hexdigest()

def extract_bvid(url):
    patterns = [
        r'bvid=([a-zA-Z0-9]+)',
        r'/video/([a-zA-Z0-9]+)',
        r'bilibili\.com/([a-zA-Z0-9]+)',
    ]
    for pattern in patterns:
        match = re.search(pattern, url)
        if match:
            return match.group(1)
    return None

def get_video_info(bvid):
    url = f'https://api.bilibili.com/x/web-interface/view?bvid={bvid}'
    try:
        response = requests.get(url, headers=headers)
        response.raise_for_status()
        data = response.json()
        if data['code'] == 0:
            return data['data']
        else:
            return None
    except Exception:
        return None

def get_video_comments(aid, page=1, pagesize=20):
    if not wbi_img_key or not wbi_sub_key:
        get_wbi_keys()
    
    params = {
        'type': 1,
        'oid': aid,
        'pn': page,
        'ps': pagesize,
        'web_location': 1550101,
        'w_rid': '',
        'wts': '',
    }
    
    try:
        url = f'https://api.bilibili.com/x/v2/reply/main?type=1&oid={aid}&pn={page}&ps={pagesize}'
        response = requests.get(url, headers=headers)
        response.raise_for_status()
        data = response.json()
        
        if data['code'] == 0:
            comments = []
            if data['data'] and data['data']['replies']:
                for item in data['data']['replies']:
                    comments.append({
                        'username': item['member']['uname'],
                        'content': item['content']['message'],
                        'likes': item['like'],
                        'reply_count': item['rcount'],
                    })
            return comments
        else:
            fallback_url = f'https://api.bilibili.com/x/v2/reply?type=1&oid={aid}&pn={page}&ps={pagesize}'
            fallback_response = requests.get(fallback_url, headers=headers)
            fallback_data = fallback_response.json()
            if fallback_data['code'] == 0 and fallback_data['data'] and fallback_data['data']['replies']:
                comments = []
                for item in fallback_data['data']['replies']:
                    comments.append({
                        'username': item['member']['uname'],
                        'content': item['content']['message'],
                        'likes': item['like'],
                        'reply_count': item['rcount'],
                    })
                return comments
            return []
    except Exception:
        return []

def scrape_video(url):
    bvid = extract_bvid(url)
    if not bvid:
        return {'error': '无法提取视频BVID'}
    
    video_info = get_video_info(bvid)
    if not video_info:
        return {'error': '无法获取视频信息'}
    
    aid = video_info['aid']
    comments = get_video_comments(aid)
    
    tags = [tag['tag_name'] for tag in video_info.get('tags', [])]
    
    return {
        'bvid': bvid,
        'title': video_info['title'],
        'description': video_info['desc'],
        'up_name': video_info['owner']['name'],
        'up_avatar': video_info['owner']['face'],
        'view_count': video_info['stat']['view'],
        'danmaku_count': video_info['stat']['danmaku'],
        'favorite_count': video_info['stat']['favorite'],
        'coin_count': video_info['stat']['coin'],
        'like_count': video_info['stat']['like'],
        'share_count': video_info['stat']['share'],
        'tags': tags,
        'duration': video_info.get('duration', 0),
        'created_time': video_info.get('ctime', 0),
        'comments': comments,
        'video_url': f'https://www.bilibili.com/video/{bvid}',
    }

def get_trending_videos(rid=0, limit=20):
    url = 'https://api.bilibili.com/x/web-interface/popular'
    try:
        response = requests.get(url, headers=headers)
        response.raise_for_status()
        data = response.json()
        
        if data['code'] == 0 and data['data'] and data['data'].get('list'):
            trending_list = []
            for idx, item in enumerate(data['data']['list'][:limit]):
                bvid = item.get('bvid', '')
                if bvid:
                    video_info = get_video_info(bvid)
                    if video_info:
                        tags = [tag['tag_name'] for tag in video_info.get('tags', [])]
                        trending_list.append({
                            'bvid': bvid,
                            'title': video_info.get('title', ''),
                            'up_name': video_info['owner'].get('name', '') if video_info.get('owner') else '',
                            'view_count': video_info['stat'].get('view', 0) if video_info.get('stat') else 0,
                            'danmaku_count': video_info['stat'].get('danmaku', 0) if video_info.get('stat') else 0,
                            'favorite_count': video_info['stat'].get('favorite', 0) if video_info.get('stat') else 0,
                            'coin_count': video_info['stat'].get('coin', 0) if video_info.get('stat') else 0,
                            'like_count': video_info['stat'].get('like', 0) if video_info.get('stat') else 0,
                            'share_count': video_info['stat'].get('share', 0) if video_info.get('stat') else 0,
                            'tags': tags if isinstance(tags, list) else [],
                            'duration': item.get('duration', video_info.get('duration', 0)),
                            'pic': item.get('pic', video_info.get('pic', '')),
                            'video_url': f'https://www.bilibili.com/video/{bvid}',
                            'rank': idx + 1,
                            'score': 0,
                        })
                    else:
                        trending_list.append({
                            'bvid': bvid,
                            'title': '',
                            'up_name': '',
                            'view_count': 0,
                            'danmaku_count': 0,
                            'favorite_count': 0,
                            'coin_count': 0,
                            'like_count': 0,
                            'share_count': 0,
                            'tags': [],
                            'duration': item.get('duration', 0),
                            'pic': item.get('pic', ''),
                            'video_url': f'https://www.bilibili.com/video/{bvid}',
                            'rank': idx + 1,
                            'score': 0,
                        })
            return trending_list
    except Exception:
        pass
    
    return []

def get_partitions():
    url = 'https://api.bilibili.com/x/web-interface/nav'
    try:
        response = requests.get(url, headers=headers)
        response.raise_for_status()
        data = response.json()
        
        if data['code'] == 0 and data['data'] and data['data']['tabs']:
            partitions = [{'id': 0, 'name': '全站热门', 'name_en': 'All'}]
            for tab in data['data']['tabs']:
                partitions.append({
                    'id': tab.get('id', 0),
                    'name': tab.get('name', ''),
                    'name_en': tab.get('name', ''),
                })
            return partitions
        else:
            return [
                {'id': 0, 'name': '全站热门', 'name_en': 'All'},
                {'id': 1, 'name': '动画', 'name_en': 'Animation'},
                {'id': 3, 'name': '音乐', 'name_en': 'Music'},
                {'id': 11, 'name': '生活', 'name_en': 'Life'},
                {'id': 36, 'name': '科技', 'name_en': 'Technology'},
                {'id': 4, 'name': '游戏', 'name_en': 'Game'},
                {'id': 5, 'name': '娱乐', 'name_en': 'Entertainment'},
                {'id': 23, 'name': '影视', 'name_en': 'Film'},
                {'id': 122, 'name': '知识', 'name_en': 'Knowledge'},
            ]
    except Exception:
        return [
            {'id': 0, 'name': '全站热门', 'name_en': 'All'},
            {'id': 1, 'name': '动画', 'name_en': 'Animation'},
            {'id': 3, 'name': '音乐', 'name_en': 'Music'},
            {'id': 11, 'name': '生活', 'name_en': 'Life'},
            {'id': 36, 'name': '科技', 'name_en': 'Technology'},
            {'id': 4, 'name': '游戏', 'name_en': 'Game'},
            {'id': 5, 'name': '娱乐', 'name_en': 'Entertainment'},
            {'id': 23, 'name': '影视', 'name_en': 'Film'},
            {'id': 122, 'name': '知识', 'name_en': 'Knowledge'},
        ]