def assemble_prompt(video_data, template='default', lang='zh'):
    title = video_data.get('title', '')
    description = video_data.get('description', '')
    tags = video_data.get('tags', [])
    up_name = video_data.get('up_name', '')
    view_count = video_data.get('view_count', 0)
    like_count = video_data.get('like_count', 0)
    favorite_count = video_data.get('favorite_count', 0)
    coin_count = video_data.get('coin_count', 0)
    danmaku_count = video_data.get('danmaku_count', 0)
    share_count = video_data.get('share_count', 0)
    duration = video_data.get('duration', 0)
    comments = video_data.get('comments', [])
    
    tag_str = ', '.join(tags) if tags else ('无' if lang == 'zh' else 'None')
    
    def format_duration(seconds):
        mins = seconds // 60
        secs = seconds % 60
        if mins >= 60:
            hours = mins // 60
            mins = mins % 60
            if lang == 'zh':
                return f"{hours}小时{mins}分钟{secs}秒"
            else:
                return f"{hours}h {mins}m {secs}s"
        if lang == 'zh':
            return f"{mins}分钟{secs}秒"
        return f"{mins}m {secs}s"
    
    top_comments = []
    for comment in sorted(comments, key=lambda x: x.get('likes', 0), reverse=True)[:8]:
        likes = comment.get('likes', 0)
        if lang == 'zh':
            top_comments.append(f"- {comment['content'][:150]} (点赞: {likes})")
        else:
            top_comments.append(f"- {comment['content'][:150]} (Likes: {likes})")
    if lang == 'zh':
        comment_str = '\n'.join(top_comments) if top_comments else '无热门评论'
    else:
        comment_str = '\n'.join(top_comments) if top_comments else 'No popular comments'
    
    if lang == 'zh':
        templates = {
            'default': f"""请对以下B站视频进行深度全面的内容分析：

【视频基本信息】
标题：{title}
UP主：{up_name}
视频时长：{format_duration(duration)}
播放量：{view_count}
点赞量：{like_count}
收藏量：{favorite_count}
投币数：{coin_count}
弹幕数：{danmaku_count}
分享数：{share_count}
标签：{tag_str}

【视频描述】
{description}

【热门评论精选】
{comment_str}

【数据分析指标】
- 点赞率：{(like_count / view_count * 100):.2f}%
- 收藏率：{(favorite_count / view_count * 100):.2f}%
- 投币率：{(coin_count / view_count * 100):.2f}%
- 弹幕密度：{(danmaku_count / max(duration, 1) * 60):.2f}条/分钟

请从以下维度进行详细分析：

1. 【内容深度分析】
   - 视频的核心主题和核心价值主张是什么？
   - 内容结构是否合理？开头、中间、结尾如何设计？
   - 信息密度如何？是否有冗余或缺失的内容？

2. 【受众画像分析】
   - 目标受众群体特征（年龄、性别、兴趣爱好等）
   - 用户观看动机是什么？他们想获得什么价值？
   - 评论区反映出的用户情绪和关注点是什么？

3. 【爆款要素拆解】
   - 标题和封面的吸引力分析（钩子设计）
   - 视频开头3秒的吸引力如何？能否留住用户？
   - 哪些内容引发了用户的强烈共鸣和互动？
   - 弹幕和评论的情绪倾向分析

4. 【互动数据洞察】
   - 点赞率、收藏率、投币率反映了什么？
   - 弹幕密度高的时间段对应什么内容？
   - 用户分享的动机是什么？如何激发更多分享？

5. 【内容优化建议】
   - 内容质量提升建议（信息准确性、深度、时效性）
   - 节奏和时长优化建议
   - 视觉和听觉体验改进建议

6. 【创作灵感与拓展】
   - 同类主题的差异化切入点
   - 可以延伸的相关话题和内容方向
   - 如何打造系列化内容？

7. 【推广策略建议】
   - 最佳发布时间窗口
   - 标签优化建议（SEO角度）
   - 跨平台分发策略（抖音、小红书等）
   - 如何与粉丝建立更深的连接？

请提供详细、具体、可执行的分析报告。""",
            
            'copywriting': f"""请模仿以下B站视频的风格，创作一篇高质量的同类主题文案：

【参考视频信息】
标题：{title}
UP主：{up_name}
视频时长：{format_duration(duration)}
播放量：{view_count}
标签：{tag_str}

【视频描述】
{description}

【热门评论观点】
{comment_str}

【要求】
1. 标题创作（提供3个不同风格的标题方案）：
   - 悬念型标题
   - 数据型标题
   - 情感共鸣型标题

2. 文案正文：
   - 保持与参考视频相似的语气和风格
   - 结构清晰，逻辑连贯
   - 开头要有强有力的钩子，吸引用户继续观看
   - 中间内容要有层次，层层递进
   - 结尾要有总结和引导互动

3. 金句提炼：
   - 提炼3-5句可以单独传播的金句
   - 适合用于社交媒体分享

4. 互动引导：
   - 在视频中设置互动点（提问、投票、话题讨论）
   - 设计引导用户点赞、收藏、投币的话术

5. 标签建议：
   - 提供10个以上相关标签
   - 包含精准标签和泛标签的组合

请提供完整的视频脚本文案。""",
            
            'marketing': f"""请为以下B站视频制定一份详细的营销推广方案：

【视频基础数据】
标题：{title}
UP主：{up_name}
视频时长：{format_duration(duration)}
播放量：{view_count}
点赞量：{like_count}
收藏量：{favorite_count}
投币数：{coin_count}
弹幕数：{danmaku_count}
分享数：{share_count}
标签：{tag_str}

【视频内容】
{description}

【观众反馈分析】
{comment_str}

【请制定以下推广方案】

1. 【目标人群画像】
   - 核心受众群体分析（年龄、性别、地域、兴趣）
   - 潜在受众群体挖掘
   - 用户痛点和需求分析

2. 【发布策略】
   - 最佳发布时间窗口分析
   - 发布前的预热策略
   - 发布后的持续运营计划

3. 【文案优化】
   - 标题优化方案（A/B测试建议）
   - 简介文案优化（关键词布局）
   - 评论区置顶评论设计

4. 【互动策略】
   - 如何引导用户弹幕互动？
   - 如何提升点赞、收藏、投币？
   - 如何引导用户分享？
   - 评论区运营策略

5. 【跨平台推广】
   - 抖音平台适配方案
   - 小红书平台文案策略
   - 微博热点联动
   - 其他平台分发建议

6. 【合作推广】
   - 同领域UP主合作建议
   - 品牌或机构合作机会
   - 社群推广策略

7. 【数据监测与优化】
   - 关键数据指标设定
   - 数据复盘和迭代方案
   - 如何根据数据调整策略

8. 【预算建议】
   - 推广预算分配建议
   - 性价比最高的推广渠道

请提供可落地执行的完整推广方案。""",
            
            'summary': f"""请对以下B站视频进行全面而简洁的总结：

【视频信息】
标题：{title}
UP主：{up_name}
视频时长：{format_duration(duration)}
播放量：{view_count}
标签：{tag_str}

【视频描述】
{description}

【热门评论】
{comment_str}

【请提供以下总结】

1. 【核心观点】（100字以内）
   用一句话概括视频的核心观点和价值。

2. 【内容要点】（分点列出）
   - 要点1
   - 要点2
   - 要点3
   - 要点4

3. 【关键数据】
   - 视频中提到的重要数据和事实

4. 【用户反馈】
   - 观众对视频的主要评价和反应
   - 评论区的核心观点

5. 【价值总结】
   - 观看此视频能获得什么？
   - 适合哪些人群观看？

请用简洁清晰的语言提供总结。""",
        }
    else:
        templates = {
            'default': f"""Please conduct a comprehensive in-depth analysis of the following Bilibili video:

[Video Basic Information]
Title: {title}
UP: {up_name}
Duration: {format_duration(duration)}
Views: {view_count}
Likes: {like_count}
Favorites: {favorite_count}
Coins: {coin_count}
Danmaku: {danmaku_count}
Shares: {share_count}
Tags: {tag_str}

[Video Description]
{description}

[Top Comments]
{comment_str}

[Data Analysis Metrics]
- Like Rate: {(like_count / view_count * 100):.2f}%
- Favorite Rate: {(favorite_count / view_count * 100):.2f}%
- Coin Rate: {(coin_count / view_count * 100):.2f}%
- Danmaku Density: {(danmaku_count / max(duration, 1) * 60):.2f} per minute

Please analyze from the following dimensions:

1. [Content Deep Analysis]
   - What is the core theme and value proposition of the video?
   - Is the content structure reasonable? How is the beginning, middle, and ending designed?
   - What is the information density? Are there redundant or missing contents?

2. [Audience Portrait Analysis]
   - Target audience characteristics (age, gender, interests, etc.)
   - What are the user viewing motivations? What value do they want to obtain?
   - What emotions and concerns are reflected in the comments?

3. [Viral Elements Breakdown]
   - Analysis of title and thumbnail attractiveness (hook design)
   - How attractive is the first 3 seconds of the video? Can it retain users?
   - Which contents triggered strong resonance and interaction?
   - Sentiment analysis of danmaku and comments

4. [Engagement Data Insights]
   - What do like rate, favorite rate, and coin rate reflect?
   - What content corresponds to high danmaku density periods?
   - What motivates users to share? How to stimulate more shares?

5. [Content Optimization Suggestions]
   - Content quality improvement suggestions (accuracy, depth, timeliness)
   - Rhythm and duration optimization suggestions
   - Visual and audio experience improvement suggestions

6. [Creative Inspiration & Expansion]
   - Differentiated entry points for similar topics
   - Related topics and content directions that can be extended
   - How to build a series of content?

7. [Promotion Strategy Suggestions]
   - Optimal publishing time window
   - Tag optimization suggestions (SEO perspective)
   - Cross-platform distribution strategy (Douyin, Xiaohongshu, etc.)
   - How to build deeper connections with fans?

Please provide a detailed, specific, and actionable analysis report.""",
            
            'copywriting': f"""Please create a high-quality copy in the style of the following Bilibili video:

[Reference Video Information]
Title: {title}
UP: {up_name}
Duration: {format_duration(duration)}
Views: {view_count}
Tags: {tag_str}

[Video Description]
{description}

[Top Comment Opinions]
{comment_str}

[Requirements]
1. Title Creation (Provide 3 different style title options):
   - Suspense-style title
   - Data-style title
   - Emotional resonance title

2. Copy Main Body:
   - Maintain similar tone and style as the reference video
   - Clear structure and logical coherence
   - Strong hook at the beginning to attract users to continue watching
   - Layered content in the middle, progressive
   - Summary and interactive guidance at the end

3. Golden Sentences Extraction:
   - Extract 3-5 golden sentences that can be spread independently
   - Suitable for social media sharing

4. Interactive Guidance:
   - Set interaction points in the video (questions, polls, topic discussions)
   - Design scripts to guide users to like, favorite, and coin

5. Tag Suggestions:
   - Provide 10+ relevant tags
   - Combination of precise tags and broad tags

Please provide a complete video script.""",
            
            'marketing': f"""Please create a detailed marketing promotion plan for the following Bilibili video:

[Video Basic Data]
Title: {title}
UP: {up_name}
Duration: {format_duration(duration)}
Views: {view_count}
Likes: {like_count}
Favorites: {favorite_count}
Coins: {coin_count}
Danmaku: {danmaku_count}
Shares: {share_count}
Tags: {tag_str}

[Video Content]
{description}

[Audience Feedback Analysis]
{comment_str}

[Please create the following promotion plan]

1. [Target Audience Portrait]
   - Core audience analysis (age, gender, region, interests)
   - Potential audience exploration
   - User pain points and needs analysis

2. [Publishing Strategy]
   - Optimal publishing time window analysis
   - Pre-release warm-up strategy
   - Post-release continuous operation plan

3. [Copy Optimization]
   - Title optimization plan (A/B testing suggestions)
   - Description copy optimization (keyword layout)
   - Comment section pinned comment design

4. [Engagement Strategy]
   - How to guide user danmaku interaction?
   - How to increase likes, favorites, and coins?
   - How to guide user sharing?
   - Comment section operation strategy

5. [Cross-platform Promotion]
   - Douyin platform adaptation plan
   - Xiaohongshu platform copy strategy
   - Weibo hot topic linkage
   - Other platform distribution suggestions

6. [Collaborative Promotion]
   - Same-field UP collaboration suggestions
   - Brand or organization collaboration opportunities
   - Community promotion strategy

7. [Data Monitoring & Optimization]
   - Key data indicator setting
   - Data review and iteration plan
   - How to adjust strategies based on data

8. [Budget Suggestions]
   - Promotion budget allocation suggestions
   - Most cost-effective promotion channels

Please provide a complete actionable promotion plan.""",
            
            'summary': f"""Please provide a comprehensive yet concise summary of the following Bilibili video:

[Video Information]
Title: {title}
UP: {up_name}
Duration: {format_duration(duration)}
Views: {view_count}
Tags: {tag_str}

[Video Description]
{description}

[Top Comments]
{comment_str}

[Please provide the following summary]

1. [Core Point] (within 100 words)
   Summarize the core point and value of the video in one sentence.

2. [Content Points] (listed)
   - Point 1
   - Point 2
   - Point 3
   - Point 4

3. [Key Data]
   - Important data and facts mentioned in the video

4. [User Feedback]
   - Main audience evaluations and reactions
   - Core opinions from comments

5. [Value Summary]
   - What can be gained from watching this video?
   - Who is this video suitable for?

Please provide a concise and clear summary.""",
        }
    
    return templates.get(template, templates['default'])