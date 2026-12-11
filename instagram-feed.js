(() => {
  const feed = document.querySelector('.instagram-feed');
  const accountList = feed.querySelector('.instagram-accounts');
  const avatar = feed.querySelector('.instagram-avatar');
  const name = feed.querySelector('.instagram-name');
  const handle = feed.querySelector('.instagram-handle');
  const profileLink = feed.querySelector('.instagram-profile-link');
  const bio = feed.querySelector('.instagram-bio');
  const stats = [...feed.querySelectorAll('[data-stat]')];
  const status = feed.querySelector('.instagram-status');
  const reels = feed.querySelector('.instagram-reels');
  const gallery = feed.querySelector('.instagram-gallery');
  const previous = feed.querySelector('.instagram-prev');
  const next = feed.querySelector('.instagram-next');
  const pagination = feed.querySelector('.instagram-pagination');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const formatter = new Intl.NumberFormat('ja-JP');
  const accounts = [...document.querySelectorAll('.showcase-card')].map((card) => {
    const image = card.querySelector('img').getAttribute('src');
    return { key: image.split('/').pop().replace('-hd.webp', ''), name: card.dataset.accountName, image };
  });
  const shortNames = ['こーきめん', '関西グルメ観光', '京都グルメ観光', 'MEAT JAPAN', '東京グルメ観光'];
  // Profile counts supplied in Instagram screenshots on 2026-12-09.
  // Follower counts are rounded by Instagram; preserve the displayed labels.
  const profileStats = [
    [53000, 535, 464, '5.3万人'],
    [172000, 10, 764, '17.2万人'],
    [114000, 3, 521, '11.4万人'],
    [12000, 47, 270, '1.2万人'],
    [12000, 7, 446, '1.2万人'],
  ];
  const clips = [
    ['sliced-beef', '厚切り肉の断面をひと目で', 8621, 35],
    ['plating', '一皿が仕上がるまで', 4372, 24],
    ['tomato-harvest', '採れたてトマトの色とつや', 2856, 18],
    ['spinach', '畑から届く新鮮な葉野菜', 1964, 12],
    ['fishing-boat', '港から届く、その日の鮮魚', 3548, 29],
  ];
  const instagramProfiles = {
    kokimen: 'ko_kimen',
    kansai: 'osaka.food.07',
    kyoto: 'kyoto.food07',
    'meat-japan': '_food510',
    tokyo: 'tokyo.food07',
  };
  const featuredPost = 'https://www.instagram.com/reel/DThmogLD1ov/';
  const clipOrders = [[1, 5, 6, 0, 2], [9, 10, 11, 12, 8, 7], [13, 17, 15, 16, 14], [18, 19, 20, 21, 22], [26, 25, 27, 23, 24]];
  const samples = Object.fromEntries(accounts.map((account, index) => {
    const [followers, following, posts, followersLabel] = profileStats[index];
    return [account.key, {
      sample: true, followers, following, posts, followersLabel,
      ...(instagramProfiles[account.key] ? {
        username: instagramProfiles[account.key],
        profileUrl: 'https://www.instagram.com/' + instagramProfiles[account.key] + '/',
      } : {}),
      reels: clipOrders[index].map((clipIndex) => {
        if (account.key === 'kokimen' && clipIndex === 0) {
          return {
            videoUrl: 'reel-samples/shibaraku.mp4',
            thumbnailUrl: 'reel-samples/shibaraku.webp',
            permalink: featuredPost,
            caption: '和牛ステーキ しばらくの紹介リール',
            likeCount: 2894,
            commentsCount: 47,
            duration: '0:22',
          };
        }
        if (account.key === 'kokimen' && clipIndex === 1) {
          return {
            videoUrl: 'reel-samples/yakiniku.mp4',
            thumbnailUrl: 'reel-samples/yakiniku.webp',
            caption: '創業70年を超える精肉店の焼肉紹介',
            likeCount: 3603,
            commentsCount: 14,
            duration: '0:23',
          };
        }
        if (account.key === 'kokimen' && clipIndex === 2) {
          return {
            videoUrl: 'reel-samples/yakiniku-dote.mp4',
            thumbnailUrl: 'reel-samples/yakiniku-dote.webp',
            caption: '焼肉 どての生タン焼肉紹介',
            likeCount: 3978,
            commentsCount: 28,
            duration: '0:22',
          };
        }
        if (account.key === 'kokimen' && clipIndex === 5) {
          return {
            videoUrl: 'reel-samples/tokyo-harami.mp4',
            thumbnailUrl: 'reel-samples/tokyo-harami.webp',
            caption: '東京の隠れた名店で味わう厚切りハラミ',
            likeCount: 2351,
            commentsCount: 8,
            duration: '0:24',
          };
        }
        if (account.key === 'kokimen' && clipIndex === 6) {
          return {
            videoUrl: 'reel-samples/dote-repeat.mp4',
            thumbnailUrl: 'reel-samples/dote-repeat.webp',
            caption: '焼肉 どてへの3回目の訪問',
            likeCount: 11000,
            likeCountLabel: '1.1万',
            commentsCount: 83,
            duration: '0:20',
          };
        }
        if (account.key === 'kansai' && clipIndex === 7) {
          return {
            videoUrl: 'reel-samples/kawaramachi-tempura.mp4',
            thumbnailUrl: 'reel-samples/kawaramachi-tempura.webp',
            caption: '河原町の寿司天ぷら酒場',
            likeCount: 7048,
            commentsCount: 64,
            duration: '0:23',
          };
        }
        if (account.key === 'kansai' && clipIndex === 8) {
          return {
            videoUrl: 'reel-samples/grand-green-tuna.mp4',
            thumbnailUrl: 'reel-samples/grand-green-tuna.webp',
            caption: 'グラングリーンの本マグロ・中トロ食べ放題',
            likeCount: 2207,
            commentsCount: 29,
            duration: '0:17',
          };
        }
        if (account.key === 'kansai' && clipIndex === 9) {
          return {
            videoUrl: 'reel-samples/dotonbori-izakaya.mp4',
            thumbnailUrl: 'reel-samples/dotonbori-izakaya.webp',
            caption: '道頓堀近くの寿司と焼き鳥の居酒屋',
            likeCount: 15000,
            likeCountLabel: '1.5万',
            commentsCount: 71,
            duration: '0:24',
          };
        }
        if (account.key === 'kansai' && clipIndex === 10) {
          return {
            videoUrl: 'reel-samples/kyoto-crab.mp4',
            thumbnailUrl: 'reel-samples/kyoto-crab.webp',
            caption: '京都のタラバガニ食べ放題',
            likeCount: 9025,
            commentsCount: 73,
            duration: '0:21',
          };
        }
        if (account.key === 'kansai' && clipIndex === 11) {
          return {
            videoUrl: 'reel-samples/kitashinchi-steak.mp4',
            thumbnailUrl: 'reel-samples/kitashinchi-steak.webp',
            caption: '北新地「仔牛」のステーキランチ',
            likeCount: 4669,
            commentsCount: 15,
            duration: '0:17',
          };
        }
        if (account.key === 'kansai' && clipIndex === 12) {
          return {
            videoUrl: 'reel-samples/moriguchi-chinese.mp4',
            thumbnailUrl: 'reel-samples/moriguchi-chinese.webp',
            caption: '大阪・守口の大盛りで知られる老舗町中華',
            likeCount: 4924,
            commentsCount: 9,
            duration: '0:14',
          };
        }
        if (account.key === 'kyoto' && clipIndex === 13) {
          return {
            videoUrl: 'reel-samples/gion-crab-lunch.mp4',
            thumbnailUrl: 'reel-samples/gion-crab-lunch.webp',
            caption: '京都・祇園の活蟹ランチ',
            likeCount: 7587,
            commentsCount: 38,
            duration: '0:16',
          };
        }
        if (account.key === 'kyoto' && clipIndex === 14) {
          return {
            videoUrl: 'reel-samples/kyoto-breakfast.mp4',
            thumbnailUrl: 'reel-samples/kyoto-breakfast.webp',
            caption: '京都で話題の朝ごはん',
            likeCount: 2934,
            commentsCount: 4,
            duration: '0:18',
          };
        }
        if (account.key === 'kyoto' && clipIndex === 15) {
          return {
            videoUrl: 'reel-samples/kyoto-spring-train.mp4',
            thumbnailUrl: 'reel-samples/kyoto-spring-train.webp',
            caption: 'トロッコ列車で巡る春の京都',
            likeCount: 4986,
            commentsCount: 8,
            duration: '0:18',
          };
        }
        if (account.key === 'kyoto' && clipIndex === 16) {
          return {
            videoUrl: 'reel-samples/kyoto-sudachi-soba.mp4',
            thumbnailUrl: 'reel-samples/kyoto-sudachi-soba.webp',
            caption: '鴨川を眺めながら味わう冷かけすだち蕎麦',
            likeCount: 7648,
            commentsCount: 20,
            duration: '0:13',
          };
        }
        if (account.key === 'kyoto' && clipIndex === 17) {
          return {
            videoUrl: 'reel-samples/light-flower-garden.mp4',
            thumbnailUrl: 'reel-samples/light-flower-garden.webp',
            caption: '蜷川実花 with EiM「光と花の庭」',
            likeCount: 16000,
            likeCountLabel: '1.6万',
            commentsCount: 50,
            duration: '0:12',
          };
        }
        if (account.key === 'meat-japan' && clipIndex === 18) {
          return {
            videoUrl: 'reel-samples/osaka-yakiniku-minami.mp4',
            thumbnailUrl: 'reel-samples/osaka-yakiniku-minami.webp',
            caption: '大阪焼肉ミナミの厚切りタン食べ放題',
            likeCount: 5576,
            commentsCount: 33,
            duration: '0:14',
          };
        }
        if (account.key === 'meat-japan' && clipIndex === 19) {
          return {
            videoUrl: 'reel-samples/umeda-ushimitsu.mp4',
            thumbnailUrl: 'reel-samples/umeda-ushimitsu.webp',
            caption: '梅田うしみつの肉の花の土鍋',
            likeCount: 35,
            commentsCount: 1,
            duration: '0:27',
          };
        }
        if (account.key === 'meat-japan' && clipIndex === 20) {
          return {
            videoUrl: 'reel-samples/fukushima-fujimoto.mp4',
            thumbnailUrl: 'reel-samples/fukushima-fujimoto.webp',
            caption: '大阪・福島の焼肉 藤もと',
            likeCount: 676,
            commentsCount: 1,
            duration: '0:29',
          };
        }
        if (account.key === 'meat-japan' && clipIndex === 21) {
          return {
            videoUrl: 'reel-samples/kyoraku-yakiniku-yabu.mp4',
            thumbnailUrl: 'reel-samples/kyoraku-yakiniku-yabu.webp',
            caption: '京都・木屋町「京洛焼肉やぶ」の和牛炙りタタキ',
            likeCount: 123,
            commentsCount: 0,
            duration: '0:26',
          };
        }
        if (account.key === 'meat-japan' && clipIndex === 22) {
          return {
            videoUrl: 'reel-samples/yakiniku-kinashi.mp4',
            thumbnailUrl: 'reel-samples/yakiniku-kinashi.webp',
            caption: '東梅田「ヤキニク キナシ」の塩タンと和牛ハラミ',
            likeCount: 62,
            commentsCount: 1,
            duration: '0:28',
          };
        }
        if (account.key === 'tokyo' && clipIndex === 23) {
          return {
            videoUrl: 'reel-samples/shinbashi-makochan.mp4',
            thumbnailUrl: 'reel-samples/shinbashi-makochan.webp',
            caption: '東京・新橋「まこちゃん 本店」の紹介リール',
            likeCount: 2391,
            commentsCount: 9,
            duration: '0:25',
          };
        }
        if (account.key === 'tokyo' && clipIndex === 24) {
          return {
            videoUrl: 'reel-samples/iidabashi-kojima.mp4',
            thumbnailUrl: 'reel-samples/iidabashi-kojima.webp',
            caption: '東京・飯田橋「焼肉こじま 離れ 飯田橋」の紹介リール',
            likeCount: 156,
            commentsCount: 1,
            duration: '0:28',
          };
        }
        if (account.key === 'tokyo' && clipIndex === 25) {
          return {
            videoUrl: 'reel-samples/jinbocho-manten.mp4',
            thumbnailUrl: 'reel-samples/jinbocho-manten.webp',
            caption: '東京・神保町「まんてん」の紹介リール',
            likeCount: 8009,
            commentsCount: 54,
            duration: '0:16',
          };
        }
        if (account.key === 'tokyo' && clipIndex === 26) {
          return {
            videoUrl: 'reel-samples/tsukishima-hazama.mp4',
            thumbnailUrl: 'reel-samples/tsukishima-hazama.webp',
            caption: '東京・月島「魚菜はざま」の紹介リール',
            likeCount: 8423,
            commentsCount: 21,
            duration: '0:25',
          };
        }
        if (account.key === 'tokyo' && clipIndex === 27) {
          return {
            videoUrl: 'reel-samples/shimbashi-sankichi.mp4',
            thumbnailUrl: 'reel-samples/shimbashi-sankichi.webp',
            caption: '東京・新橋「らーめん 三吉」の紹介リール',
            likeCount: 3778,
            commentsCount: 20,
            duration: '0:17',
          };
        }
        const [file, caption, likeCount, commentsCount] = clips[clipIndex];
        return { videoUrl: 'reel-samples/' + file + '.mp4', thumbnailUrl: 'reel-samples/' + file + '.webp', caption, likeCount, commentsCount, duration: '0:07' };
      }),
    }];
  }));
  let selected = 0;
  let data = {};
  const visible = new Map();
  const playbackPreferences = new WeakMap();
  const revealedHearts = new Set();
  const visibleHeartMedia = new Set();
  const heartTimers = new Map();

  function syncHeartAnimations() {
    heartTimers.forEach((timer, media) => {
      if (document.hidden || !visibleHeartMedia.has(media)) {
        clearTimeout(timer);
        heartTimers.delete(media);
      }
    });
    if (document.hidden) return;
    visibleHeartMedia.forEach((media) => {
      if (revealedHearts.has(media.dataset.heartKey) || heartTimers.has(media)) return;
      heartTimers.set(media, setTimeout(() => {
        heartTimers.delete(media);
        if (document.hidden || !media.isConnected || !visibleHeartMedia.has(media)) return;
        revealedHearts.add(media.dataset.heartKey);
        media.classList.add('is-heart-seen', 'is-heart-revealing');
      }, 800));
    });
  }

  const heartObserver = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && entry.intersectionRatio >= .5) visibleHeartMedia.add(entry.target);
      else visibleHeartMedia.delete(entry.target);
    });
    syncHeartAnimations();
  }, { threshold: [0, .5] }) : null;


  let nearFeed = false;

  function preloadOpeningReels() {
    if (!nearFeed || selected !== 0 || reducedMotion.matches) return;
    [...reels.querySelectorAll('video')].slice(0, 2).forEach((video) => {
      video.preload = 'auto';
    });
  }

  function syncPlayback() {
    reels.querySelectorAll('video').forEach((video) => {
      const autoPlaying = !document.hidden && !reducedMotion.matches &&
        (visible.get(video) ?? 0) >= .4 && playbackPreferences.get(video) !== 'paused';
      const manuallyPlaying = playbackPreferences.get(video) === 'playing' &&
        !document.hidden && (!observer || (visible.get(video) ?? 0) > 0);
      if (!autoPlaying && !manuallyPlaying) video.pause();
      else if (video.paused) video.play().catch(() => {});
    });
  }

  const observer = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach((entry) => visible.set(entry.target, entry.intersectionRatio));
    syncPlayback();
  }, { rootMargin: '96px 0px', threshold: [0, .4, .6, .85, 1] }) : null;

  const preloadObserver = observer && new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    nearFeed = true;
    preloadOpeningReels();
    preloadObserver.disconnect();
  }, { rootMargin: '1200px 0px' });
  preloadObserver?.observe(feed);

  function https(value) {
    if (typeof value !== 'string') return '';
    try {
      const url = new URL(value);
      return url.protocol === 'https:' ? url.href : '';
    } catch {
      return '';
    }
  }

  function mediaUrl(value, sample) {
    if (sample && /^reel-samples\/[a-z-]+\.(mp4|webp)$/.test(value)) return value;
    return https(value);
  }

  function scrollToCard(index) {
    const first = reels.firstElementChild;
    const card = reels.children[index];
    if (first && card) {
      reels.scrollTo({ left: card.offsetLeft - first.offsetLeft, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    }
  }

  function updateNavigation() {
    const first = reels.firstElementChild;
    const second = reels.children[1];
    const step = first && second ? second.offsetLeft - first.offsetLeft : 0;
    const max = reels.scrollWidth - reels.clientWidth;
    const positions = step > 0 ? 1 + Math.round(max / step) : 1;
    const position = step > 0 ? Math.round(reels.scrollLeft / step) : 0;
    previous.hidden = position === 0;
    next.hidden = position >= positions - 1;
    if (pagination.children.length !== (positions > 1 ? positions : 0)) {
      pagination.replaceChildren();
      for (let index = 0; positions > 1 && index < positions; index++) {
        const button = document.createElement('button');
        button.type = 'button';
        button.setAttribute('aria-label', '表示位置 ' + (index + 1));
        button.addEventListener('click', () => scrollToCard(index));
        pagination.append(button);
      }
    }
    [...pagination.children].forEach((button, index) => button.setAttribute('aria-current', String(index === position)));
    previous.onclick = () => scrollToCard(position - 1);
    next.onclick = () => scrollToCard(position + 1);
  }

  function appendReelCounts(media, reel) {
    const counts = document.createElement('div');
    counts.className = 'instagram-reel-counts';
    const metrics = [
      ['いいね', reel.likeCount, 'M12 21 3.5 13a5.4 5.4 0 0 1 8.5-6.6A5.4 5.4 0 0 1 20.5 13Z'],
      ['コメント', reel.commentsCount, 'M12 3C6.5 3 2 6.7 2 11.3c0 4.6 4.5 8.3 10 8.3 1.6 0 3.1-.3 4.4-.9L22 21l-1.5-4.7c1-1.4 1.5-3.1 1.5-5C22 6.7 17.5 3 12 3Z'],
    ];
    for (const [label, value, path] of metrics) {
      if (!Number.isSafeInteger(value) || value < 0) continue;
      const metric = document.createElement('span');
      if (label === 'いいね') metric.className = 'instagram-reel-like';
      metric.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + path + '"/></svg>';
      const number = document.createElement('span');
      number.textContent = (label === 'いいね' && reel.likeCountLabel) || formatter.format(value);
      number.setAttribute('aria-label', label + ' ' + formatter.format(value) + '件');
      metric.append(number);
      counts.append(metric);
    }
    if (counts.childElementCount) media.append(counts);
  }

  function render(index) {
    selected = index;
    const account = accounts[index];
    const profile = data[account.key] ?? samples[account.key];
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    name.textContent = shortNames[index] || account.name;
    feed.querySelector('.instagram-reels-title').textContent = name.textContent + 'のリール';
    avatar.src = https(profile.avatarUrl) || account.image;
    handle.hidden = !profile.username;
    handle.textContent = profile.username ? '@' + profile.username : '';
    const url = https(profile.profileUrl);
    profileLink.hidden = !url;
    if (url) profileLink.href = url;
    else profileLink.removeAttribute('href');
    bio.textContent = profile.biography ?? '';
    bio.hidden = !bio.textContent;
    stats.forEach((node) => {
      const value = profile[node.dataset.stat];
      node.textContent = Number.isSafeInteger(value) && value >= 0
        ? (node.dataset.stat === 'followers' && profile.followersLabel) || formatter.format(value)
        : '—';
    });

    reels.querySelectorAll('video').forEach((video) => video.pause());
    observer?.disconnect();
    visible.clear();
    heartObserver?.disconnect();
    heartTimers.forEach(clearTimeout);
    heartTimers.clear();
    visibleHeartMedia.clear();
    const entries = Array.isArray(profile.reels) ? [...profile.reels] : [];
    const likeCount = (reel) => Number.isSafeInteger(reel?.likeCount) && reel.likeCount >= 0 ? reel.likeCount : -1;
    entries.sort((a, b) => likeCount(b) - likeCount(a));
    const cards = (profile.sample ? entries : entries.slice(0, 5)).flatMap((reel) => {
      const videoUrl = mediaUrl(reel?.videoUrl, profile.sample);
      const poster = mediaUrl(reel?.thumbnailUrl, profile.sample);
      const permalink = https(reel?.permalink);
      if (!videoUrl && !permalink) return [];
      const card = document.createElement('figure');
      const media = document.createElement('div');
      media.className = 'instagram-reel-media';
      media.dataset.heartKey = account.key + '|' + (videoUrl || permalink || poster);
      if (revealedHearts.has(media.dataset.heartKey)) media.classList.add('is-heart-seen');
      if (videoUrl) {
        const video = document.createElement('video');
        video.muted = true;
        video.defaultMuted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = 'none';
        if (poster) video.poster = poster;
        video.src = videoUrl;
        const togglePlayback = document.createElement('button');
        togglePlayback.type = 'button';
        togglePlayback.className = 'instagram-reel-playback';
        const caption = reel.caption || 'Instagramリール';
        function updatePlaybackButton() {
          togglePlayback.dataset.paused = String(video.paused);
          togglePlayback.setAttribute('aria-label', (video.paused ? '再生する' : '一時停止する') + ' — ' + caption);
        }
        video.addEventListener('play', updatePlaybackButton);
        video.addEventListener('pause', updatePlaybackButton);
        togglePlayback.addEventListener('click', () => {
          if (video.paused) {
            playbackPreferences.set(video, 'playing');
            video.play().catch(updatePlaybackButton);
          } else {
            playbackPreferences.set(video, 'paused');
            video.pause();
          }
        });
        updatePlaybackButton();
        media.append(video, togglePlayback);
      } else if (poster) {
        const image = document.createElement('img');
        image.src = poster;
        image.alt = '';
        image.loading = 'lazy';
        media.append(image);
      }
      const badge = document.createElement('img');
      badge.src = 'platforms/instagram.webp';
      badge.alt = '';
      badge.width = 18;
      badge.height = 18;
      badge.className = 'instagram-reel-badge';
      if (permalink) {
        const link = document.createElement('a');
        link.className = 'instagram-reel-link';
        link.href = permalink;
        link.setAttribute('aria-label', 'Instagramでリールを見る');
        link.append(badge);
        media.append(link);
      } else {
        media.append(badge);
      }
      if (reel.duration) {
        const duration = document.createElement('span');
        duration.className = 'instagram-duration';
        duration.textContent = reel.duration;
        media.append(duration);
      }
      appendReelCounts(media, reel);
      card.append(media);
      return [card];
    });
    reels.replaceChildren(...cards);
    preloadOpeningReels();
    reels.scrollLeft = 0;
    gallery.hidden = !cards.length;
    updateNavigation();
    status.hidden = !!cards.length;
    status.textContent = data[account.key] ? '表示できるリールはありません。' : 'Instagramのリールは準備中です。';
    reels.querySelectorAll('video').forEach((video) => observer?.observe(video));
    reels.querySelectorAll('.instagram-reel-media:has(.instagram-reel-like)').forEach((media) => heartObserver?.observe(media));
  }

  const buttons = accounts.map((account, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    const image = document.createElement('img');
    image.src = account.image;
    image.alt = '';
    image.width = 32;
    image.height = 32;
    const label = document.createElement('span');
    label.className = 'instagram-account-label';
    const fullLabel = document.createElement('span');
    fullLabel.className = 'instagram-desktop-label';
    fullLabel.textContent = shortNames[index] || account.name;
    const mobileLabel = document.createElement('span');
    mobileLabel.className = 'instagram-mobile-label';
    mobileLabel.textContent = ['こーきめん', '関西', '京都', 'MEAT JAPAN', '東京'][index] || fullLabel.textContent;
    label.append(fullLabel, mobileLabel);
    const check = document.createElement('span');
    check.className = 'instagram-account-check';
    check.textContent = '✓';
    check.setAttribute('aria-hidden', 'true');
    button.setAttribute('aria-label', fullLabel.textContent + 'の動画を表示');
    button.setAttribute('aria-controls', 'instagram-account-panel');
    button.append(image, label, check);
    button.addEventListener('click', () => {
      if (selected === index) return;
      render(index);
      if (window.matchMedia('(max-width: 760px)').matches) {
        const panel = feed.querySelector('.instagram-panel');
        const header = document.querySelector('.site-header');
        const headerBottom = Math.max(16, Math.min(header?.getBoundingClientRect().bottom || 0, 110)) + 12;
        const bounds = gallery.getBoundingClientRect();
        const needsScroll = bounds.top > window.innerHeight - 140 || bounds.bottom < headerBottom;
        if (needsScroll) {
          window.scrollTo({
            top: window.scrollY + panel.getBoundingClientRect().top - headerBottom,
            behavior: reducedMotion.matches ? 'instant' : 'smooth'
          });
        }
        if (!reducedMotion.matches) {
          [feed.querySelector('.instagram-reels-title'), gallery].forEach(element => {
            element.getAnimations().forEach(animation => animation.cancel());
            element.animate(
              [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }],
              { duration: 380, delay: needsScroll ? 220 : 0, fill: 'backwards', easing: 'cubic-bezier(.2,.7,.3,1)' }
            );
          });
        }
      }
    });
    accountList.append(button);
    return button;
  });
  if (!buttons.length) return;
  render(selected);
  reels.addEventListener('scroll', updateNavigation, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(updateNavigation).observe(reels);
  else window.addEventListener('resize', updateNavigation);
  document.addEventListener('visibilitychange', syncPlayback);
  document.addEventListener('visibilitychange', syncHeartAnimations);
  reducedMotion.addEventListener('change', syncPlayback);
  // The server can replace this public JSON with a periodically refreshed snapshot.
  fetch('instagram-feed.json').then((response) => response.ok ? response.json() : null)
    .then((snapshot) => {
      if (!snapshot?.accounts) return;
      data = snapshot.accounts;
      render(selected);
    }).catch(() => {});
})();
