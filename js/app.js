const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false');
  }));

  const projects = {
    zerg: { title: 'ZERG`S DAY',
      type: 'YOUTUBE PROMOTION VIDEO',
      description: '스타크래프트 게임 플레이를 소재로 구성한 유튜브 프로모션 영상입니다.',
      image: 'assets/zerg.jpg',
      video:'https://www.youtube.com/embed/tYbNUW_XPeM?si=wglmino_cLknMvzt',
      // gif: 'assets/gif/zerg.gif',   ← GIF 파일을 넣고 앞의 // 를 지우면 '주요기능' 링크가 나타납니다
      tags: ['VIDEO EDITING', 'STARCRAFT', 'PROMOTION'],
      info: '1920*1080, 29.97 FPS, 17 Days, 1인 제작',
      contribution: 'After Effects - 30% || Premiere Pro - 20% || 촬영본 - 50%', 
      concept: '스타크래프트 1:1 시청자 매칭 리그 DNTV 유튜브 홍보영상으로, '+ 
      '전 레전드 저그 프로게이머 ‘박태민’을 초청하여 [저그의 날]을 지정. '+
      'DNTV 시청자들과 박태민이 함께하고, 즐길 수 있으며 기대감을 높이기 위해 영상을 제작.'
    },
    stress: { title: 'STRESS OFF!',
      type: 'INFOGRAPHIC · 2D MOTION',
      description: '일상에서 마주하는 스트레스와 나를 위한 작은 휴식의 순간을 2D 그래픽으로 표현한 인포그래픽 영상입니다.',
      image: 'assets/stress.jpg',
      video:'https://www.youtube.com/embed/UP0xR-Rmvfs?si=8pOpPFKzL41mkk1Q',
      tags: ['INFOGRAPHIC', '2D MOTION', 'AFTER EFFECTS', 'LIFE STYLE', 'HEALING'],
      info: '1920*1080, 29.97 FPS, 3 Days, 1인 제작',
      contribution: 'After Effects - 50% || Premiere - 10% || GOOGLE FLOW - 30% || ElevenLabs - 10%',
      concept: 'STRESS OFF!' + ' 스트레스를 끄고, 나를 켜다'
    },
    demon: { title: '마왕의 게임',
      type: 'AI USED NOVEL PROMOTION',
      description: '소설의 세계관과 주요 장면을 영상으로 소개하기 위한 티저 기획 프로젝트입니다.',
      image: 'assets/demon.jpg',
      video:'https://www.youtube.com/embed/FtSWJI9OUyg?si=rwUEEOF6XKMAf-ah',
      tags: ['TEASER', 'STORYTELLING', 'AI CONTENT'] ,
      info: '1920*1080, 29.97 FPS, 5 Days, 1인 제작',
      contribution: 'After Effects - 35% || Photoshop - 10% || Premiere Pro - 5% || ChatGPT - 20% || Google Flow - 20% ||Suno Ai - 5% || Elevenlabs - 5%',
      concept: '소설의 내용을 영상화 하여, 독자들이 기대할 수 있도록 티저영상을 제작.'
    },
    scon: { title: 'SCON',
      type: 'BRAND PROMOTION',
      description: '브랜드의 인상과 메시지를 타이포그래피 및 영상 요소로 구성한 프로젝트입니다.',
      image: 'assets/scon.jpg',
      video:'https://www.youtube.com/embed/eeqy5wpColw?si=9lUDfwBTTWtrZVGK',
      tags: ['BRANDING', 'VIDEO', 'MOTION'],
      info: '1920*1080, 29.97 FPS, 4 Days, 1인 제작',
      contribution: 'After Effects - 80% || Photoshop - 10% || Premiere Pro - 10%',
      concept: '일반 시청자에게는 버추얼 콘텐츠가 선사하는 신선한 즐거움과 가능성을,' 
      + '기업 고객에게는 캐릭터IP와 버추얼 기술을 활용한 새로운 브랜드커뮤니케이션의 가능성을 제시한다.'
    },
    toxic: { title: 'TOXIC',
      type: 'TYPOGRAPHY',
      description: '타이포그래피의 형태와 리듬을 활용해 시각적 분위기를 전달하는 영상 작업입니다.',
      image: 'assets/toxic.jpg',
      video:'https://www.youtube.com/embed/rO9kbHjPa4A?si=mx6SzC0U0Txv_BuP',
      tags: ['TYPOGRAPHY', 'MOTION GRAPHIC'] ,
      info: '1920*1080, 29.97 FPS, 2 Days, 1인 제작',
      contribution: 'After Effects - 100%',
      concept: '유해한 욕망, 흔들리는 자아 - 인간 내면에 존재하는 욕망과 불안, '+
       '혼란이 점점 심화되면서 결국 자신을 지배하고 파괴하는 과정을 타이포그래피로 표현한 작품. '+
       '"보이지 않는 인간의 내면적 독성과 욕망을 타이포그래피의 움직임으로 시각화하다."'
    },
    animal: { title: '동물보호 관리시스템',
      type: 'INFOGRAPHIC · 2D MOTION',
      description: '유기견을 소재로 구성한 인포그래픽 영상입니다.',
      image: 'assets/animal.png',
      video:'https://www.youtube.com/embed/-Tylwi1jozY?si=g6GSsAShDQf-WK4b',
      tags: ['INFOGRAPHIC', 'ABANDONED DOG', 'ANIMAL', '2D MOTION'] ,
      info: '1920*1080, 29.97 FPS, 2 Days, 2인 제작',
      contribution: 'After Effects - 100%',
      concept: '반려동물 양육 가구가 늘어나는 만큼 유기되는 반려견도 계속 생겨나고 있습니다. 이 영상은 유기견 문제를 어렵고 무거운 이야기가 아니라 누구나 쉽게 이해할 수 있는 시각 언어로 전달하기 위해 기획했습니다.'
    },
    farm: { title: '지리적표시제도',
      type: '2D MOTION · TYPOGRAPHY',
      description: '농수산물의 지리적표시제도에 대한 교육영상을 홍보하는 영상입니다.',
      image: 'assets/지리적표시.png',
      video:'https://www.youtube.com/embed/33T4Qxmli8I?si=wb_GzKsh8b9hGM0G',
      tags: ['TYPOGRAPHY', '2D MOTION', '지리적표시제도', '교육영상 홍보'] ,
      info: '1920*1080, 29.97 FPS, 3 Days, 1인 제작',
      contribution: 'After Effects - 70%, Premiere Pro - 30%',
      concept: '농수산 및 축산 지역특산물의 가치를 보호하는 지리적표시를 등록대상자와 관리자를 위해 필수 교육영상을 제작하고, 이 영상을 홍보하고자 만든 영상입니다.'
    },
    ageRating: { title: 'MINIATURE 3D 연령고지',
      type: '3D GRAPHICS',
      description: '기차와 버스가 운행하는 미니어처 교통 공간을 배경으로 제작한 3D 연령고지 영상입니다. 로우폴리 스타일의 아기자기한 오브젝트와 움직임을 활용하여 시청 연령 정보를 친근하게 전달합니다.',
      image: 'assets/연령고지.png',
      video:'https://www.youtube.com/embed/R4GNcZkXOnc?si=nxVtzayZbKSKX8M-',
      tags: ['3D GRAPHICS', 'BLENDER', 'LOW POLY', 'AGE RATING', '3D ANIMATION'] ,
      info: '1920*1080, 29.97 FPS, 3 Days, 1인 제작',
      contribution: 'Blender - 80%, After Effects - 10%, Premiere Pro - 10%',
      concept: '기차와 버스가 운행하는 작은 미니어처 교통 세계를 구현하여 연령고지 정보를 친근하고 자연스럽게 전달하는 것을 목표로 제작. 로우폴리 스타일의 단순화된 형태와 밝고 부드러운 색감을 활용하여 아기자기한 공간을 구성하고, 카메라 이동과 오브젝트 애니메이션을 통해 시각적인 재미를 더함. 마지막에는 숫자 15를 강조하여 시청 연령 정보를 명확하게 전달하도록 연출.'
    },
    crimeScene: { title: '추리게임 크라임씬 Title',
      type: 'PROGRAM TITLE VIDEO',
      description: '범죄 스릴러 수사 예능 타이틀 영상입니다.',
      image: 'assets/crimeScene.jpg',
      video:'https://www.youtube.com/embed/0vtVAJY_L78?si=cb4atruWDH2aQV_z',
      tags: ['VIDEO EDITING', 'CRIMESCENE', 'SUSPECT'],
      info: '1920*1080, 29.97 FPS, 5 Days, 1인 제작',
      contribution: 'After Effects - 50% || Premiere Pro - 10% || Illustrator - 35% || Photoshop - 5%',
      concept: '사건 현장부터 용의자 추리와 범인 검거까지, 긴장감 넘치는 수사 과정을 담아낸 크라임씬 타이틀 모션그래픽.'
    },
      hangro: { title: '항로표지공사 홍보영상',
      type: '공사 필수교육 홍보영상',
      description: '항로표지공사 필수교육 홍보영상입니다.',
      image: 'assets/hangro.png',
      video:'https://www.youtube.com/embed/2vLj1eXjj9E?si=rbk0ST4AXw3S3U0J',
      tags: ['항로표지공사', '계약업무', '필수교육'],
      info: '1920*1080, 29.97 FPS, 2 Days, 1인 제작',
      contribution: 'After Effects - 50% || Photoshop - 50%',
      concept: '항로표지공사 필수교육 홍보영상'
  },
      playList_01: { title: '내만내듣 플레이리스트 - 01',
      type: 'Music PlayList',
      description: '내가 만들어서 내가 들으려고 만든 플레이리스트 첫번째 영상',
      image: 'assets/playList_01.png',
      video:'https://www.youtube.com/embed/jtE11RPrM6I?si=qsQi2nWTjCiNEJs0',
      tags: ['Music', '락발라드', 'PlayList', '8090갬성', '지르고싶다'],
      info: '1920*1080, 29.97 FPS, 1 Days, 1인 제작',
      contribution: 'Photoshop - 50% || Premiere Pro - 30% || AfterEffect - 20%',
      concept: '노동요를 찾다찾다 시간뺏기는게 싫어서 내가 만들어 내가 들으려고 만든 노동요 플레이리스트 첫번째 영상입니다.'
  },
      playList_02: { title: '내만내듣 플레이리스트 - 02',
      type: 'Music PlayList',
      description: '내가 만들어서 내가 들으려고 만든 플레이리스트 두번째 영상',
      image: 'assets/playList_02.png',
      video:'https://www.youtube.com/embed/rq_Pas7B4NU?si=_1eBLFwtB1NPCYfK',
      tags: ['Music', '씨야', 'PlayList', '노동요', '사랑해요김연지'],
      info: '1920*1080, 29.97 FPS, 1 Days, 1인 제작',
      contribution: 'Photoshop - 50% || Premiere Pro - 30% || AfterEffect - 20%',
      concept: '노동요를 찾다찾다 시간뺏기는게 싫어서 내가 만들어 내가 들으려고 만든 노동요 플레이리스트 두번째 영상입니다.'
  },
      Country_of_Origin_Labeling_System: { title: '원산지표기 AI 캠페인 영상',
      type: '공익광고',
      description: '공익광고 캠페인 영상',
      image: 'assets/원산지.jpg',
      gif: 'assets/gif/previz.gif',
      video:'https://www.youtube.com/embed/EiyiFcOuCkI?si=no0xl52rwf3B6jQQ',
      tags: ['원산지표기', '원산지표시제도', '공익광고', '캠페인영상', '정책홍보'],
      info: '1920*1080, 29.97 FPS, 6 Days, 1인 제작',
      contribution: 'Google Flow - 35% || Premiere Pro - 25% || Claude AI - 15% || AfterEffect - 15% || Photoshop- 5% || ChatGPT - 5%',
      concept: '수사 드라마의 긴장감과 코믹한 반전 요소를 결합한 반전형 공익 캠페인. 초반에는 심각한 사건을 추적하는 수사 드라마 형식으로 시작해 시청자의 호기심과 몰입감을 유도한다. 마치 중대한 범죄 사건을 파헤치는 듯한 무겁고 진지한 분위기를 연출하지만, 이야기가 전개될수록 예상치 못한 코믹한 반전을 통해 분위기를 전환한다. 진지한 수사극과 유쾌한 반전의 대비를 활용해 원산지 표시라는 다소 딱딱한 정책 정보를 재미있고 인상적으로 전달한다. 이를 통해 시청자의 흥미를 끌어내는 동시에 원산지 표시의 중요성을 자연스럽게 각인시키는 것이 핵심 콘셉트다.'
  }
  };
  const dialog = document.querySelector('.project-dialog');
  const dialogImage = document.querySelector('#dialog-image');

  // NEXT, PREVIOUS 삽입
    const projectIds = Object.keys(projects);   // zerg, stress, demon, scon, toxic 순서
  let currentId = null;

  // 팝업 내용 채우기
  function fillDialog(id) {
    const project = projects[id];
    if (!project) return;
    currentId = id;
    document.querySelector('#dialog-title').textContent = project.title;
    document.querySelector('#dialog-type').textContent = project.type;
    document.querySelector('#dialog-description').textContent = project.description;
    document.querySelector('#dialog-info').textContent = project.info;
    document.querySelector('#dialog-contribution').textContent = project.contribution;
    document.querySelector('#dialog-concept').textContent = project.concept;
    dialogImage.src = project.video;

    // 주요기능 링크: project.gif 값이 있을 때만 보이고, 새 창으로 GIF를 엽니다.
    const featureLink = document.querySelector('#dialog-feature');
    if (project.gif) {
      featureLink.href = project.gif;
      featureLink.hidden = false;
    } else {
      featureLink.hidden = true;
      featureLink.removeAttribute('href');
    }
    document.querySelector('#dialog-tags').innerHTML = project.tags.map(tag => `<span>${tag}</span>`).join('');
  }

  // 카드 클릭 → 해당 작품으로 팝업 열기
  document.querySelectorAll('[data-project]').forEach(card => card.addEventListener('click', () => {
    fillDialog(card.dataset.project);
    dialog.showModal();
  }));

  // 이전 / 다음 작품 (처음과 끝은 서로 이어짐)
  const goTo = (step) => {
    const i = projectIds.indexOf(currentId);
    fillDialog(projectIds[(i + step + projectIds.length) % projectIds.length]);
  };
  document.querySelector('.dialog-next').addEventListener('click', () => goTo(1));
  document.querySelector('.dialog-prev').addEventListener('click', () => goTo(-1));

  // 팝업을 닫으면 영상 재생 중지
  dialog.addEventListener('close', () => { dialogImage.src = ''; });
  // NEXT, PREVIOUS 삽입 완료
  
  document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && dialog.open) dialog.close(); });

  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  const sections = [...document.querySelectorAll('#about, #works, #contact')];
  const navObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.main-nav a').forEach(a => a.classList.toggle('active', a.dataset.nav === entry.target.id));
    }
  }), { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(section => navObserver.observe(section));