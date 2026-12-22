import {
  LanguageCode,
  ScriptureQuote,
  ThreePoisonId,
} from '../types/dharma';

export type MindArchetype = 'radiant' | 'serene' | 'tense' | 'tired' | 'clear';

export function makeHash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function createPRNG(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface LocalizedAuraMeta {
  auraTitle: string;
  headlines: string[];
  primaryLabel: string;
  secondaryLabel: string;
}

export const AURA_BY_ARCHETYPE: Record<LanguageCode, Record<MindArchetype, LocalizedAuraMeta>> = {
  ko: {
    radiant: {
      auraTitle: '맑은 연꽃 기운',
      headlines: [
        '미소 속에 자비가 번져 좋은 인연이 찾아드는 날',
        '연꽃처럼 환한 안색이 주변까지 밝히는 하루',
        '따뜻한 마음의 빛이 복덕으로 돌아오는 날',
      ],
      primaryLabel: '환희·온화함',
      secondaryLabel: '설렘',
    },
    serene: {
      auraTitle: '차분한 산사의 새벽',
      headlines: [
        '고요한 연못처럼 마음이 맑게 가라앉은 날',
        '산사의 새벽 공기처럼 흔들림 없이 평온한 하루',
        '비움의 여유 속에서 지혜가 또렷해지는 날',
      ],
      primaryLabel: '평온함',
      secondaryLabel: '조급함',
    },
    tense: {
      auraTitle: '잠시 멈춤이 필요한 구름 기운',
      headlines: [
        '미간의 힘을 풀고 한 숨 고르면 길이 열리는 날',
        '열심히 달려온 마음에 잠시 쉼표를 찍어주는 하루',
        '서두르지 않고 호흡을 가다듬으면 맑아지는 날',
      ],
      primaryLabel: '집중·책임감',
      secondaryLabel: '긴장·근심',
    },
    tired: {
      auraTitle: '보리수 그늘의 휴식 기운',
      headlines: [
        '지친 몸과 마음을 다독이며 기운을 채우는 날',
        '무거운 짐을 잠시 내려놓고 스스로를 안아주는 하루',
        '고요한 쉼이 내일의 맑은 지혜가 되어주는 날',
      ],
      primaryLabel: '고요·성찰',
      secondaryLabel: '피로감',
    },
    clear: {
      auraTitle: '법당의 아침 햇살 기운',
      headlines: [
        '또렷한 눈빛에 맑은 지혜가 서리는 상쾌한 날',
        '마음의 창이 활짝 열려 좋은 소식이 스미는 하루',
        '맑은 정신으로 작은 선업을 쌓기 좋은 날',
      ],
      primaryLabel: '맑음·지혜',
      secondaryLabel: '분주함',
    },
  },
  en: {
    radiant: {
      auraTitle: 'Pure Lotus Radiance',
      headlines: [
        'A warm smile invites kind connections and quiet grace today',
        'Your bright lotus aura uplifts everyone you meet',
      ],
      primaryLabel: 'Warm Joy',
      secondaryLabel: 'Eagerness',
    },
    serene: {
      auraTitle: 'Dawn at a Mountain Temple',
      headlines: [
        'Still as a clear temple pond, wisdom shines effortlessly today',
        'A calm dawn breeze steadies your heart all day long',
      ],
      primaryLabel: 'Serenity',
      secondaryLabel: 'Restlessness',
    },
    tense: {
      auraTitle: 'Drifting Clouds Asking for a Pause',
      headlines: [
        'Softening your brow and taking one slow breath opens the way',
        'A gentle pause turns busy tension into clear poise today',
      ],
      primaryLabel: 'Focus',
      secondaryLabel: 'Tension',
    },
    tired: {
      auraTitle: 'Shade Beneath the Bodhi Tree',
      headlines: [
        'Be kind to your tired heart and let gentle rest restore you',
        'Setting down heavy thoughts brings quiet renewal today',
      ],
      primaryLabel: 'Reflection',
      secondaryLabel: 'Fatigue',
    },
    clear: {
      auraTitle: 'Morning Sunlight in the Sanctuary',
      headlines: [
        'Clear eyes and open presence welcome fresh insight today',
        'Crisp morning clarity guides your kindest steps forward',
      ],
      primaryLabel: 'Clarity',
      secondaryLabel: 'Busyness',
    },
  },
  es: {
    radiant: {
      auraTitle: 'Luz Pura de Loto',
      headlines: ['Tu sonrisa serena atrae encuentros amables hoy'],
      primaryLabel: 'Calidez',
      secondaryLabel: 'Impulso',
    },
    serene: {
      auraTitle: 'Alba en el Templo de Montaña',
      headlines: ['Tu calma interior refleja la claridad de un estanque quieto'],
      primaryLabel: 'Serenidad',
      secondaryLabel: 'Prisa',
    },
    tense: {
      auraTitle: 'Nubes que Piden una Pausa',
      headlines: ['Relaja el entrecejo y respira hondo para aclarar el camino'],
      primaryLabel: 'Enfoque',
      secondaryLabel: 'Tensión',
    },
    tired: {
      auraTitle: 'Sombra del Árbol Bodhi',
      headlines: ['Hoy es un buen día para cuidar tu descanso con ternura'],
      primaryLabel: 'Calma',
      secondaryLabel: 'Cansancio',
    },
    clear: {
      auraTitle: 'Sol de Mañana en el Santuario',
      headlines: ['Una mirada clara abre puertas a buenas noticias hoy'],
      primaryLabel: 'Claridad',
      secondaryLabel: 'Actividad',
    },
  },
  fr: {
    radiant: {
      auraTitle: 'Éclat du Lotus Pur',
      headlines: ['Votre sourire paisible attire de belles rencontres aujourd’hui'],
      primaryLabel: 'Joie Douce',
      secondaryLabel: 'Élan',
    },
    serene: {
      auraTitle: 'Aube au Temple de Montagne',
      headlines: ['Votre calme intérieur reflète la clarté d’un étang immobile'],
      primaryLabel: 'Sérénité',
      secondaryLabel: 'Hâte',
    },
    tense: {
      auraTitle: 'Nuages Invitant à la Pause',
      headlines: ['Détendre le front et respirer doucement éclaire votre journée'],
      primaryLabel: 'Attention',
      secondaryLabel: 'Tension',
    },
    tired: {
      auraTitle: 'Ombre Bienveillante du Bodhi',
      headlines: ['Accordez à votre cœur un repos doux et réparateur aujourd’hui'],
      primaryLabel: 'Recueillement',
      secondaryLabel: 'Fatigue',
    },
    clear: {
      auraTitle: 'Soleil du Matin au Sanctuaire',
      headlines: ['Un regard limpide ouvre la voie à des choix justes'],
      primaryLabel: 'Clarté',
      secondaryLabel: 'Mouvement',
    },
  },
  ru: {
    radiant: {
      auraTitle: 'Свет чистого лотоса',
      headlines: ['Тёплая улыбка притягивает добрые встречи и светлый настрой'],
      primaryLabel: 'Теплота',
      secondaryLabel: 'Волнение',
    },
    serene: {
      auraTitle: 'Рассвет в горном храме',
      headlines: ['Спокойное сердце сегодня ясно, как тихая горная вода'],
      primaryLabel: 'Покой',
      secondaryLabel: 'Спешка',
    },
    tense: {
      auraTitle: 'Облака, зовущие к паузе',
      headlines: ['Расслабьте брови и сделайте мягкий выдох — путь станет яснее'],
      primaryLabel: 'Собранность',
      secondaryLabel: 'Напряжение',
    },
    tired: {
      auraTitle: 'Тень дерева Бодхи',
      headlines: ['Поберегите себя сегодня — тихий отдых вернёт силы и ясность'],
      primaryLabel: 'Тишина',
      secondaryLabel: 'Усталость',
    },
    clear: {
      auraTitle: 'Утренний свет в храме',
      headlines: ['Ясный взгляд помогает спокойно заметить верное решение'],
      primaryLabel: 'Ясность',
      secondaryLabel: 'Суета',
    },
  },
};

export const SCRIPTURE_POOL: Record<LanguageCode, Record<MindArchetype, ScriptureQuote[]>> = {
  ko: {
    radiant: [
      {
        source: '법구경 (Dhammapada)',
        verse: '기쁨이 가득한 마음으로 부처님의 가르침을 따르는 이는, 어디서나 편안히 잠들고 맑게 깨어난다.',
        commentary: '오늘 얼굴에 피어난 따뜻한 미소가 그 자체로 가장 큰 복덕입니다. 이 온기를 만나는 이들에게 나누어 보세요.',
        hwadu: '오늘 나의 작은 미소가 누구의 하루를 환하게 밝혀줄 수 있을까요?',
      },
      {
        source: '자비경 (Metta Sutta)',
        verse: '어머니가 목숨을 걸고 외아들을 지키듯, 모든 생명을 향해 끝없는 자비의 마음을 일으키라.',
        commentary: '마음이 넉넉하고 밝을 때 건네는 다정한 말 한마디는 오래 남는 선업(좋은 공덕)이 됩니다.',
        hwadu: '오늘 내가 가장 먼저 따뜻한 안부를 건네고 싶은 인연은 누구인가요?',
      },
      {
        source: '화엄경 (Avatamsaka Sutra)',
        verse: '모든 것은 오직 마음이 지어내는 것이니, 맑은 마음을 내면 온 세상이 맑은 연꽃밭이 된다.',
        commentary: '지금 품고 있는 밝고 고운 마음이 오늘 만나는 일과 사람들을 자연스레 좋은 방향으로 이끌어 줍니다.',
        hwadu: '지금 내 마음속에서 가장 감사하게 빛나는 일 한 가지는 무엇인가요?',
      },
    ],
    serene: [
      {
        source: '숫타니파타 (Sutta Nipata)',
        verse: '물소리에 놀라지 않는 사자처럼, 그물에 걸리지 않는 바람처럼, 진흙에 물들지 않는 연꽃처럼 홀로 고요히 걸으라.',
        commentary: '주변의 크고 작은 소란에 휩쓸리지 않고 나만의 고요한 중심을 지킬 수 있는 아주 맑은 하루입니다.',
        hwadu: '세상의 소란 속에서도 흔들리지 않는 나만의 고요한 자리는 어디인가요?',
      },
      {
        source: '금강경 (Diamond Sutra)',
        verse: '머무는 바 없이 그 마음을 내어라 (응무소주 이생기심).',
        commentary: '지나간 일에 매달리거나 아직 오지 않은 일을 미리 걱정하지 않고, 지금 눈앞의 순간에 담백하게 마음을 실어 보세요.',
        hwadu: '지금 이 순간, 내가 꼭 쥐고 있지 않아도 괜찮은 생각은 무엇인가요?',
      },
      {
        source: '법구경 (Dhammapada)',
        verse: '깊고 맑은 호수가 잔잔하듯, 지혜로운 이의 마음은 진리를 들을 때 고요히 맑아진다.',
        commentary: '지금의 잔잔하고 평온한 안색을 그대로 지키며 천천히 판단하면 어떤 일도 순리대로 풀립니다.',
        hwadu: '오늘 하루, 서두르지 않고 천천히 음미하고 싶은 순간은 언제인가요?',
      },
    ],
    tense: [
      {
        source: '법구경 (Dhammapada)',
        verse: '성냄을 버리고 자만을 내려놓으며, 모든 얽매임에서 벗어난 이에게는 괴로움이 찾아들지 않는다.',
        commentary: '마음이 조금 급하거나 어깨에 힘이 들어가 있네요. 지금 당장 숨을 한 번 길게 내쉬는 것만으로도 번뇌의 절반은 흩어집니다.',
        hwadu: '오늘 내가 조급해지거나 화가 난다면, 실은 무엇을 지키고 싶어서일까요?',
      },
      {
        source: '반야심경 (Heart Sutra)',
        verse: '마음에 걸림이 없으므로 두려움이 없고, 뒤바뀐 헛된 생각을 멀리 떠난다.',
        commentary: '미간에 맺힌 근심은 대부분 아직 일어나지 않은 일에 대한 염려입니다. 잠시 멈추어 “괜찮다” 하고 마음을 놓아 주세요.',
        hwadu: '지금 나를 긴장하게 만드는 걱정 중, 오늘 당장 내려놓아도 되는 것은 무엇일까요?',
      },
      {
        source: '법구경 (Dhammapada)',
        verse: '거친 물결을 잠재우는 것은 힘센 노가 아니라, 잠시 멈추어 바람이 지나가길 기다리는 여유다.',
        commentary: '애써 밀어붙이기보다 잠깐 물 한 잔 마시며 호흡을 고를 때, 오히려 가장 현명한 해법이 보입니다.',
        hwadu: '지금 이 문제를 해결하기 위해 ‘더 애쓰는 것’과 ‘잠시 멈추는 것’ 중 무엇이 필요할까요?',
      },
    ],
    tired: [
      {
        source: '법구경 (Dhammapada)',
        verse: '건강은 가장 큰 이익이요, 만족할 줄 아는 마음은 가장 큰 재산이며, 고요한 평온은 가장 큰 행복이다.',
        commentary: '요즘 마음이 참 애를 많이 썼습니다. 오늘은 더 잘하려 애쓰기보다 지친 나 자신을 가장 먼저 자비롭게 안아 주세요.',
        hwadu: '오늘 하루, 지친 나 자신에게 가장 따뜻하게 건네고 싶은 위로의 말은 무엇인가요?',
      },
      {
        source: '유마경 (Vimalakirti Sutra)',
        verse: '마음이 맑아지면 국토(세상)가 맑아지나니, 먼저 내 안의 쉼터부터 고요히 가꾸라.',
        commentary: '몸과 마음이 조금 지쳐 있을 때는 바깥에서 답을 찾기보다 10분간의 조용한 휴식이 가장 훌륭한 수행입니다.',
        hwadu: '오늘 내가 죄책감 없이 온전히 쉬어도 되는 10분은 언제일까요?',
      },
      {
        source: '초발심자경문',
        verse: '지나간 어제는 이미 흘러갔고 다가올 내일은 아직 이르지 않았으니, 다만 오늘의 호흡을 편안히 돌보라.',
        commentary: '피곤함이 쌓인 날에는 할 일을 하나 줄이고 잠자리에 일찍 드는 것도 훌륭한 자기 돌봄(자비)입니다.',
        hwadu: '오늘 꼭 하지 않아도 괜찮은 일 한 가지를 덜어낸다면 무엇일까요?',
      },
    ],
    clear: [
      {
        source: '법구경 (Dhammapada)',
        verse: '깨어 있음은 죽지 않는 길이요, 게으름은 어둠의 길이다. 맑게 깨어 있는 이는 늘 자유롭다.',
        commentary: '오늘 눈빛이 참 맑고 또렷합니다. 미뤄두었던 작은 결심이나 배움을 차분히 시작하기에 아주 좋은 날입니다.',
        hwadu: '오늘 맑은 정신으로 가장 정성껏 마음을 쏟고 싶은 일 하나는 무엇인가요?',
      },
      {
        source: '잡아함경 (Samyutta Nikaya)',
        verse: '작은 물방울이 모여 큰 항아리를 채우듯, 지혜로운 이는 작은 선업을 날마다 차곡차곡 쌓아간다.',
        commentary: '거창한 목표보다 오늘 눈앞의 작은 일 하나를 정성스레 마치는 마음이 큰 복덕의 씨앗이 됩니다.',
        hwadu: '오늘 하루 나를 성장시켜 줄 아주 작은 실천 한 가지는 무엇일까요?',
      },
      {
        source: '화엄경 (Avatamsaka Sutra)',
        verse: '처음 발심(마음을 낸 순간)이 곧 깨달음의 완성이라.',
        commentary: '오늘 아침 품은 맑고 선한 다짐을 잊지 않고 하루 끝까지 부드럽게 이어가 보세요.',
        hwadu: '내가 처음 이 일을 시작했을 때 품었던 순수한 마음은 무엇이었나요?',
      },
    ],
  },
  en: {
    radiant: [
      {
        source: 'Dhammapada',
        verse: 'One who drinks deeply of the Dharma lives in joy with a clear and serene mind.',
        commentary: 'The gentle warmth in your face today is a blessing in itself—share it freely with those around you.',
        hwadu: 'Whose day could brighten today because of one small smile from me?',
      },
      {
        source: 'Metta Sutta',
        verse: 'Just as a mother protects her only child, cultivate boundless goodwill toward all living beings.',
        commentary: 'A single kind word spoken from an open heart becomes a lasting seed of merit.',
        hwadu: 'Who is one person I can greet with genuine warmth today?',
      },
    ],
    serene: [
      {
        source: 'Sutta Nipata',
        verse: 'Like a lotus unstained by water, walk calmly and freely with an untroubled heart.',
        commentary: 'Your steady stillness lets you move through a busy day without losing your peaceful center.',
        hwadu: 'Where inside myself can I always return when the world feels loud?',
      },
      {
        source: 'Diamond Sutra',
        verse: 'Let your mind awaken without clinging to anything at all.',
        commentary: 'Release yesterday’s regrets and tomorrow’s rush; rest lightly in what is right before you.',
        hwadu: 'What thought can I gently open my hand and let go of right now?',
      },
    ],
    tense: [
      {
        source: 'Dhammapada',
        verse: 'Let go of anger, let go of pride; no sorrow clings to the one who loosens their grip.',
        commentary: 'A touch of tension is resting on your brow. One slow, soft exhale dissolves half of today’s worry.',
        hwadu: 'When frustration rises today, what fragile thing am I trying to protect?',
      },
      {
        source: 'Heart Sutra',
        verse: 'With no hindrance in the mind, there is no fear—only spacious ease.',
        commentary: 'Most tension comes from rehearsing what hasn’t happened yet. Pause and breathe gently.',
        hwadu: 'Which worry can I lay down for just the next hour?',
      },
    ],
    tired: [
      {
        source: 'Dhammapada',
        verse: 'Health is the greatest gift, contentment the greatest wealth, and peace the highest joy.',
        commentary: 'You have carried a lot lately. Today, offer yourself the same compassion you give others.',
        hwadu: 'What kind word does my tired heart most need to hear from me today?',
      },
    ],
    clear: [
      {
        source: 'Dhammapada',
        verse: 'Drop by drop the water pot fills; step by step the wise fill their lives with goodness.',
        commentary: 'Your clear eyes and steady focus make today ideal for completing one meaningful task mindfully.',
        hwadu: 'What single small act today deserves my fullest, calmest presence?',
      },
    ],
  },
  es: {
    radiant: [{ source: 'Dhammapada', verse: 'Quien vive con el corazón alegre y claro descansa siempre en paz.', commentary: 'Tu sonrisa de hoy es un regalo de armonía; compártela con sencillez.', hwadu: '¿A quién puedo regalarle hoy una palabra sincera de calma?' }],
    serene: [{ source: 'Sutta Nipata', verse: 'Como el loto que no se mancha con el agua, camina en serena libertad.', commentary: 'Mantén tu centro tranquilo incluso si el día trae prisa alrededor.', hwadu: '¿Qué puedo soltar hoy para caminar más ligero?' }],
    tense: [{ source: 'Sutra del Corazón', verse: 'Sin obstáculos en la mente, no existe el miedo y regresa la paz.', commentary: 'Relaja los hombros y respira profundo; no hace falta resolver todo de golpe.', hwadu: 'Cuando surge la prisa, ¿qué estoy intentando controlar?' }],
    tired: [{ source: 'Dhammapada', verse: 'La salud es el mayor regalo y la serenidad el mayor tesoro.', commentary: 'Hoy el mejor mérito es cuidar tu descanso sin culpa.', hwadu: '¿Qué descanso breve me devolverá la sonrisa hoy?' }],
    clear: [{ source: 'Dhammapada', verse: 'Gota a gota se llena la vasija; gesto a gesto crece la bondad.', commentary: 'Tu claridad mental de hoy favorece un paso sereno y bien hecho.', hwadu: '¿En qué pequeña tarea pondré toda mi atención hoy?' }],
  },
  fr: {
    radiant: [{ source: 'Dhammapada', verse: 'Celui qui suit la voie avec un cœur joyeux repose dans une paix limpide.', commentary: 'Votre sourire doux éclaire naturellement ceux qui croisent votre route.', hwadu: 'À qui puis-je offrir une parole bienveillante aujourd’hui ?' }],
    serene: [{ source: 'Sutta Nipata', verse: 'Tel le lotus intact au-dessus de l’eau, avancez avec un esprit libre et serein.', commentary: 'Votre calme intérieur est votre meilleur guide face au rythme de la journée.', hwadu: 'Quelle pensée puis-je déposer doucement dès maintenant ?' }],
    tense: [{ source: 'Sutra du Cœur', verse: 'Sans entrave dans l’esprit, la crainte s’efface et laisse place à la paix.', commentary: 'Détendez votre front : une respiration lente suffit à rouvrir l’espace.', hwadu: 'Lorsque l’impatience monte, qu’est-ce que je cherche à protéger ?' }],
    tired: [{ source: 'Dhammapada', verse: 'La santé est le plus grand bien, la sérénité la plus grande joie.', commentary: 'Prenez soin de vous avec douceur : se reposer est aussi une pratique.', hwadu: 'Quel geste tendre puis-je m’offrir aujourd’hui ?' }],
    clear: [{ source: 'Dhammapada', verse: 'Goutte après goutte le vase se remplit ; pas à pas grandit la sagesse.', commentary: 'Votre clarté d’esprit est idéale pour accomplir une action juste.', hwadu: 'Quelle petite action mérite toute ma présence aujourd’hui ?' }],
  },
  ru: {
    radiant: [{ source: 'Дхаммапада', verse: 'Тот, кто идёт по пути с ясным и радостным сердцем, везде пребывает в покое.', commentary: 'Ваша тёплая улыбка сегодня сама по себе — источник доброй гармонии.', hwadu: 'Кому я могу подарить сегодня простое доброе слово?' }],
    serene: [{ source: 'Сутта-Нипата', verse: 'Подобно лотосу, незапятнанному водой, иди по жизни спокойно и свободно.', commentary: 'Сохраняйте внутреннюю тишину — она поможет мягко пройти любые дела.', hwadu: 'Какую лишнюю мысль я могу отпустить прямо сейчас?' }],
    tense: [{ source: 'Сутра Сердца', verse: 'Когда в уме нет преград, уходит тревога и приходит светлый покой.', commentary: 'Сделайте один долгий спокойный выдох — напряжение мягко рассеется.', hwadu: 'Что я пытаюсь защитить, когда начинаю спешить или сердиться?' }],
    tired: [{ source: 'Дхаммапада', verse: 'Здоровье — величайший дар, а довольство и покой — высшее богатство.', commentary: 'Сегодня лучшая практика — бережно отдохнуть и восстановить силы.', hwadu: 'Как я могу проявить доброту к самому себе сегодня?' }],
    clear: [{ source: 'Дхаммапада', verse: 'Капля за каплей наполняется сосуд; шаг за шагом растёт добродетель.', commentary: 'Ясный взгляд сегодня поможет спокойно завершить важное маленькое дело.', hwadu: 'Какому одному делу я уделю сегодня всё своё спокойное внимание?' }],
  },
};

export interface ThreePoisonTemplate {
  name: string;
  subtitle: string;
  advices: string[];
  tips: string[];
}

export const THREE_POISONS_BANK: Record<LanguageCode, Record<ThreePoisonId, ThreePoisonTemplate>> = {
  ko: {
    greed: {
      name: '탐(貪) · 욕심과 집착',
      subtitle: '더 많이, 더 빨리 얻고 싶은 마음',
      advices: [
        '오늘은 남과 비교하거나 한 번에 큰 성과를 바라는 마음이 고개를 들기 쉬워요. 이미 내 손안에 있는 작은 풍요를 먼저 돌아보면 마음이 한결 넉넉해집니다.',
        '욕심이 앞서면 눈앞의 소중한 인연과 평온을 놓치기 쉽습니다. 오늘은 ‘조금 덜어내기’가 오히려 더 큰 복덕으로 돌아오는 날입니다.',
      ],
      tips: [
        '결제나 결정 전 10초만 멈추고 “지금 꼭 필요한가?” 스스로 물어보기',
        '오늘 이미 누리고 있는 고마운 것 3가지를 마음속으로 세어보기',
      ],
    },
    anger: {
      name: '진(瞋) · 화와 조급함',
      subtitle: '뜻대로 되지 않아 올라오는 짜증과 분노',
      advices: [
        '미간에 약간의 긴장이 느껴질 때는 사소한 말이나 지연에도 마음이 쉽게 달아오를 수 있어요. 상대의 서툼을 잠깐만 너그럽게 바라보면 갈등이 부드럽게 녹아내립니다.',
        '화는 상대보다 내 마음을 먼저 태우는 불씨입니다. 오늘은 답답한 순간이 오면 대답하기 전 세 번만 깊게 숨을 쉬어 보세요.',
      ],
      tips: [
        '마음이 치밀 때 바로 말하지 않고 물 한 모금 마신 뒤 부드럽게 답하기',
        '어깨와 턱에 들어간 힘을 툭 내려놓으며 “그럴 수도 있지” 되뇌기',
      ],
    },
    delusion: {
      name: '치(癡) · 어리석음과 막연한 불안',
      subtitle: '지나친 걱정과 앞선 추측으로 흐려지는 마음',
      advices: [
        '아직 일어나지 않은 일을 미리 걱정하거나, 남의 속마음을 지레짐작하면 마음이 쉽게 피곤해집니다. 오늘은 보이는 사실만 담백하게 받아들여 보세요.',
        '생각이 꼬리를 물수록 마음의 거울이 흐려집니다. 복잡한 고민은 잠시 접어두고 지금 눈앞의 단순한 일 한 가지에 집중해 보세요.',
      ],
      tips: [
        '꼬리에 꼬리를 무는 걱정이 떠오르면 종이에 딱 한 줄로 적고 덮어두기',
        '스마트폰을 15분만 내려놓고 창밖 하늘이나 나무를 바라보며 눈 쉬기',
      ],
    },
  },
  en: {
    greed: {
      name: 'Greed · Clinging & Wanting More',
      subtitle: 'Restless craving or comparison',
      advices: ['Comparison or wanting quick gains may stir quietly today. Pause to appreciate what is already whole in your hands.'],
      tips: ['Before buying or deciding, pause for 10 seconds and ask: “Do I truly need this right now?”'],
    },
    anger: {
      name: 'Anger · Impatience & Irritation',
      subtitle: 'Tension when things don’t go as planned',
      advices: ['Small delays may feel sharper when tension lingers. A gentle breath before replying protects both your peace and your bonds.'],
      tips: ['Take one sip of water and soften your shoulders before answering anything frustrating.'],
    },
    delusion: {
      name: 'Delusion · Overthinking & Foggy Worry',
      subtitle: 'Guessing outcomes before they happen',
      advices: ['Worrying about unhappened futures clouds your clarity. Step back into the simple, tangible moment right in front of you.'],
      tips: ['Set your phone aside for 15 minutes and look softly at the sky or trees outside.'],
    },
  },
  es: {
    greed: { name: 'Apego · Deseo de Más', subtitle: 'Prisa por acumular o comparar', advices: ['Agradecer lo que ya tienes hoy traerá mayor ligereza que buscar más.'], tips: ['Haz una pausa de 10 segundos antes de decidir o comprar algo.'] },
    anger: { name: 'Ira · Impaciencia', subtitle: 'Tensión ante pequeños retrasos', advices: ['Una respiración profunda antes de responder protege tu paz interior.'], tips: ['Relaja los hombros y bebe un sorbo de agua si sientes prisa.'] },
    delusion: { name: 'Confusión · Preocupación', subtitle: 'Pensar demasiado en lo que aún no ocurre', advices: ['Vuelve a los hechos sencillos del presente para despejar la mente.'], tips: ['Descansa 15 minutos de las pantallas y mira el cielo.'] },
  },
  fr: {
    greed: { name: 'Avidité · Attachement', subtitle: 'Envie de comparer ou d’en vouloir plus', advices: ['Reconnaître la richesse déjà présente apaise aussitôt le cœur.'], tips: ['Avant d’acheter ou de décider, prenez 10 secondes de silence.'] },
    anger: { name: 'Colère · Impatience', subtitle: 'Agacement face aux imprévus', advices: ['Respirer lentement avant de répondre transforme la tension en douceur.'], tips: ['Relâchez la mâchoire et buvez une gorgée d’eau calme.'] },
    delusion: { name: 'Illusion · Inquiétude', subtitle: 'Suppositions qui brouillent la clarté', advices: ['Revenir à ce qui est simple et concret éclaire aussitôt l’esprit.'], tips: ['Posez votre téléphone 15 minutes et regardez par la fenêtre.'] },
  },
  ru: {
    greed: { name: 'Жадность · Привязанность', subtitle: 'Желание получить больше и скорее', advices: ['Благодарность за то, что уже есть, сегодня принесёт больше радости, чем спешка.'], tips: ['Перед покупкой или решением сделайте паузу на 10 секунд.'] },
    anger: { name: 'Гнев · Нетерпение', subtitle: 'Раздражение от мелких задержек', advices: ['Три спокойных вдоха перед ответом сохранят и ваш покой, и добрые отношения.'], tips: ['Опустите плечи и сделайте глоток воды, если почувствуете спешку.'] },
    delusion: { name: 'Неведение · Тревожные мысли', subtitle: 'Излишние догадки о будущем', advices: ['Вернитесь к простым фактам настоящего момента — туман сразу рассеется.'], tips: ['Отложите телефон на 15 минут и спокойно посмотрите в окно.'] },
  },
};

export interface ObangsaekEntry {
  hex: string;
  names: Record<LanguageCode, string>;
  note: Record<LanguageCode, string>;
}

export const TEMPLE_COLORS: ObangsaekEntry[] = [
  {
    hex: '#2d6a5b',
    names: { ko: '단청 비취청 (청록)', en: 'Temple Celadon Jade', es: 'Jade de Templo', fr: 'Jade de Temple', ru: 'Храмовый нефрит' },
    note: { ko: '오방색 청(靑) · 지친 눈과 마음을 맑게 식혀주는 색', en: 'Five-Element Blue-Green · Cools and refreshes the mind', es: 'Aporta frescura y calma mental', fr: 'Apaise et rafraîchit l’esprit', ru: 'Освежает и успокаивает ум' },
  },
  {
    hex: '#c48b2c',
    names: { ko: '금불 치자황 (황금빛)', en: 'Saffron Temple Gold', es: 'Oro Azafrán', fr: 'Or Safran', ru: 'Шафрановое золото' },
    note: { ko: '오방색 황(黃) · 중심을 단단히 세우고 복덕을 모으는 색', en: 'Five-Element Gold · Grounds your center with abundance', es: 'Fortalece el centro interior', fr: 'Ancre votre équilibre intérieur', ru: 'Укрепляет внутренний центр' },
  },
  {
    hex: '#b8533f',
    names: { ko: '연꽃 단청홍 (주홍빛)', en: 'Lotus Dancheong Rose', es: 'Rosa Loto', fr: 'Rose Lotus', ru: 'Лотосовый коралл' },
    note: { ko: '오방색 적(赤) · 자비의 온기와 따뜻한 인연을 부르는 색', en: 'Five-Element Red · Invites compassion and warm ties', es: 'Atrae calidez y compasión', fr: 'Invite chaleur et bienveillance', ru: 'Приносит тепло и доброту' },
  },
  {
    hex: '#e8e0d0',
    names: { ko: '백련 한지백 (맑은 미색)', en: 'White Lotus Hanji', es: 'Blanco Loto', fr: 'Blanc Lotus', ru: 'Белый лотос' },
    note: { ko: '오방색 백(白) · 번뇌를 비우고 깨끗한 시작을 돕는 색', en: 'Five-Element White · Clears clutter for fresh stillness', es: 'Limpia y renueva la claridad', fr: 'Clarifie et allège l’esprit', ru: 'Очищает мысли и дарит ясность' },
  },
  {
    hex: '#3b4a56',
    names: { ko: '산사 먹빛 (현묵색)', en: 'Sumi Mountain Slate', es: 'Tinta de Montaña', fr: 'Encre de Montagne', ru: 'Горная тушь' },
    note: { ko: '오방색 흑(黑) · 깊은 지혜와 고요한 집중을 지키는 색', en: 'Five-Element Deep Ink · Protects quiet wisdom', es: 'Guarda la sabiduría profunda', fr: 'Protège la sagesse silencieuse', ru: 'Хранит тихую мудрость' },
  },
  {
    hex: '#8c6244',
    names: { ko: '침향 백단색 (향나무빛)', en: 'Sandalwood Incense', es: 'Sándalo Cálido', fr: 'Bois de Santal', ru: 'Тёплый сандал' },
    note: { ko: '사찰 고목의 색 · 흔들리는 마음을 포근히 감싸주는 색', en: 'Warm temple timber · Wraps your heart in quiet comfort', es: 'Envuelve el corazón en sosiego', fr: 'Enveloppe le cœur de douceur', ru: 'Окутывает душу спокойным теплом' },
  },
];

export const BUDDHIST_ITEMS: Record<LanguageCode, string[]> = {
  ko: ['나무 합장주 (염주)', '연꽃 문양 손수건', '따뜻한 연잎차 한 잔', '보리수 잎 책갈피', '은은한 백단향·침향', '처마 풍경 소리', '작은 목탁 키링', '도자기 다기 찻잔'],
  en: ['Wooden Mala Bracelet', 'Lotus Motif Handkerchief', 'Warm Lotus Leaf Tea', 'Bodhi Leaf Bookmark', 'Sandalwood Incense', 'Temple Wind Chime', 'Mini Wooden Moktak Charm', 'Ceramic Teacup'],
  es: ['Pulsera Mala de madera', 'Pañuelo de loto', 'Té tibio de hoja de loto', 'Marcapáginas de Bodhi', 'Incienso de sándalo', 'Campanilla de templo'],
  fr: ['Bracelet Mala en bois', 'Mouchoir motif lotus', 'Thé chaud au lotus', 'Marque-page feuille de Bodhi', 'Encens de santal', 'Carillon de temple'],
  ru: ['Деревянные чётки-браслет', 'Платок с узором лотоса', 'Тёплый лотосовый чай', 'Закладка с листом Бодхи', 'Сандаловое благовоние', 'Храмовый колокольчик'],
};

export const DIRECTIONS_I18N: Record<LanguageCode, string[]> = {
  ko: ['동쪽 (해가 뜨는 지혜의 방위)', '남동쪽 (따뜻한 인연이 모이는 방위)', '남쪽 (맑은 광명이 비추는 방위)', '서쪽 (고요한 쉼이 깃드는 방위)', '북동쪽 (마음이 차분히 정돈되는 방위)'],
  en: ['East (Dawn Wisdom)', 'Southeast (Warm Connections)', 'South (Bright Clarity)', 'West (Peaceful Rest)', 'Northeast (Calm Renewal)'],
  es: ['Este (Sabiduría)', 'Sureste (Afinidad)', 'Sur (Claridad)', 'Oeste (Descanso)', 'Noreste (Renovación)'],
  fr: ['Est (Sagesse)', 'Sud-Est (Rencontres)', 'Sud (Clarté)', 'Ouest (Repos)', 'Nord-Est (Renouveau)'],
  ru: ['Восток (Мудрость)', 'Юго-восток (Добрые связи)', 'Юг (Ясность)', 'Запад (Покой)', 'Северо-восток (Обновление)'],
};

export const AUSPICIOUS_TIMES: Record<LanguageCode, string[]> = {
  ko: ['오전 7시 ~ 9시 (새벽 맑은 기운)', '오전 10시 ~ 12시 (지혜가 열리는 때)', '오후 2시 ~ 4시 (부드러운 인연의 때)', '오후 5시 ~ 7시 (하루를 정돈하는 때)', '오후 8시 ~ 10시 (고요한 명상의 때)'],
  en: ['07:00 – 09:00 (Dawn Clarity)', '10:00 – 12:00 (Bright Insight)', '14:00 – 16:00 (Warm Harmony)', '17:00 – 19:00 (Gentle Unwind)', '20:00 – 22:00 (Quiet Meditation)'],
  es: ['07:00 – 09:00', '10:00 – 12:00', '14:00 – 16:00', '17:00 – 19:00', '20:00 – 22:00'],
  fr: ['07h00 – 09h00', '10h00 – 12h00', '14h00 – 16h00', '17h00 – 19h00', '20h00 – 22h00'],
  ru: ['07:00 – 09:00', '10:00 – 12:00', '14:00 – 16:00', '17:00 – 19:00', '20:00 – 22:00'],
};

export const TALISMAN_PHRASES: Record<LanguageCode, { phrase: string; sub: string }[]> = {
  ko: [
    { phrase: '연꽃처럼 물들지 않고, 맑은 물처럼 흐르길', sub: '오늘 하루 그대의 마음에 맑은 평온이 깃들기를 발원합니다' },
    { phrase: '비우는 만큼 채워지고, 낮추는 만큼 높아지리라', sub: '욕심을 한 뼘 내려놓으면 뜻밖의 복덕이 찾아옵니다' },
    { phrase: '머무는 곳마다 자비의 연등이 환히 밝혀지길', sub: '오늘 마주치는 모든 인연이 따뜻하고 순탄하길 기원합니다' },
    { phrase: '한 걸음 멈추어 숨 고르면, 구름 뒤에 늘 맑은 달이 있네', sub: '조급함은 흘려보내고 고요한 지혜만 마음에 남기세요' },
    { phrase: '오늘 심은 작은 미소가 내일의 큰 공덕이 되리라', sub: '부드러운 말 한마디가 그대의 하루를 지켜줍니다' },
    { phrase: '바람은 불어도 산은 흔들리지 않듯, 내 마음도 고요하리라', sub: '단단하고 평온한 중심이 오늘 하루를 지켜줍니다' },
    { phrase: '스쳐 가는 모든 인연에 감사가 꽃피는 하루 되소서', sub: '고마운 마음이 모이는 곳에 늘 좋은 일이 머뭅니다' },
    { phrase: '어제의 근심은 흘려보내고, 지금 이 호흡에만 머무소서', sub: '지금 이 순간이 가장 평안한 부처님의 자리입니다' },
  ],
  en: [
    { phrase: 'Unstained like a lotus, flowing freely like clear water', sub: 'May serene clarity walk beside you throughout this day' },
    { phrase: 'Where you soften and let go, quiet grace flows in', sub: 'A light heart welcomes unexpected kindness and ease' },
    { phrase: 'May a lantern of compassion glow wherever you step today', sub: 'Wishing warmth and harmony in every encounter' },
    { phrase: 'Pause for one soft breath—the bright moon still shines behind the clouds', sub: 'Release the rush and rest in quiet wisdom' },
  ],
  es: [
    { phrase: 'Puro como el loto, libre como el agua clara', sub: 'Que la serenidad acompañe cada paso de tu día' },
    { phrase: 'Al soltar un poco, la paz llena tus manos', sub: 'Un corazón ligero atrae encuentros amables' },
  ],
  fr: [
    { phrase: 'Pur comme le lotus, libre comme l’eau claire', sub: 'Que la sérénité illumine chacun de vos pas aujourd’hui' },
    { phrase: 'En lâchant prise, la grâce trouve sa place', sub: 'Un cœur léger accueille naturellement la paix' },
  ],
  ru: [
    { phrase: 'Чист, как лотос, и свободен, как горная вода', sub: 'Пусть тихая ясность сопровождает вас весь этот день' },
    { phrase: 'Отпуская лишнее, мы открываем сердце покою', sub: 'Лёгкое сердце притягивает добрые встречи' },
  ],
};

export const MERIT_MISSIONS: Record<LanguageCode, string[]> = {
  ko: [
    '오늘 처음 만나는 사람에게 먼저 따뜻한 미소 짓기',
    '점심 식사 전 두 손을 모으고 세 번 깊게 호흡하며 감사하기',
    '저녁에 오늘 감사했던 일 딱 1가지 떠올리며 마음속으로 인사하기',
    '엘리베이터나 출입문에서 뒷사람을 위해 3초만 문 잡아주기',
    '고마웠던 가족이나 지인에게 짧은 안부 메시지 1통 보내기',
    '오늘 하루 누군가의 말을 끊지 않고 끝까지 따뜻하게 들어주기',
    '물 한 잔을 마실 때 급히 삼키지 않고 천천히 음미하며 마시기',
    '길가에 떨어진 작은 쓰레기 하나를 조용히 주워 버리기',
    '거울 속 나를 보며 “오늘도 참 애쓰고 있구나” 다정히 말해주기',
    '식사할 때 음식을 남기지 않고 정성껏 감사하며 먹기',
    '짜증이 올라오려 할 때 5초만 숨 고르고 부드러운 말로 바꾸어 말하기',
    '하루 중 3분만 스마트폰을 내려놓고 창밖 하늘이나 나무 바라보기',
    '주변 동료나 가족의 작은 장점을 찾아 진심으로 칭찬 한마디 건네기',
    '잠들기 전 오늘 실수했던 나 자신을 너그럽게 용서하고 토닥이기',
    '걸을 때 발바닥이 땅에 닿는 느낌을 10걸음 동안 고요히 느껴보기',
    '오늘 만나는 서비스 직원분께 눈을 맞추고 “감사합니다” 인사하기',
  ],
  en: [
    'Offer a warm, genuine smile to the very first person you meet today',
    'Take three slow, grateful breaths before your midday meal',
    'Before sleep, recall one simple moment you felt grateful for today',
    'Hold the door open for someone behind you with quiet kindness',
    'Send one short, caring message to someone you appreciate',
    'Listen fully to someone today without interrupting or rushing',
    'Drink one glass of water slowly, noticing its refreshing coolness',
    'Look in the mirror and say gently: “You are doing your best today”',
  ],
  es: [
    'Regala una sonrisa cálida a la primera persona que veas hoy',
    'Respira profundo tres veces con gratitud antes de almorzar',
    'Recuerda esta noche una cosa sencilla por la que dar gracias',
    'Envía un breve mensaje de cariño a alguien que aprecias',
  ],
  fr: [
    'Offrez un sourire sincère à la première personne croisée aujourd’hui',
    'Prenez trois respirations lentes et reconnaissantes avant le déjeuner',
    'Ce soir, notez mentalement un simple moment de gratitude',
    'Envoyez un court message bienveillant à un proche',
  ],
  ru: [
    'Подарите тёплую искреннюю улыбку первому человеку, которого встретите сегодня',
    'Сделайте три спокойных вдоха с благодарностью перед обедом',
    'Вечером вспомните одно простое событие дня, за которое вы благодарны',
    'Напишите короткое доброе сообщение близкому человеку',
  ],
};

export const DAILY_PRAYERS: Record<LanguageCode, string[]> = {
  ko: [
    '오늘 하루, 제 마음이 연꽃처럼 맑아 모든 인연에게 작은 평안을 전하게 하소서. 서두름은 내려놓고 감사함만 남게 하소서.',
    '부처님의 지혜와 자비가 오늘 제 걸음마다 함께하여, 어리석은 걱정은 흩어지고 따뜻한 선업만 차곡차곡 쌓이게 하소서.',
    '오늘 만나는 모든 이들이 평안하고 행복하기를 발원합니다. 먼저 이해하고 먼저 미소 짓는 넉넉한 마음을 주옵소서.',
    '지친 어깨의 짐을 잠시 내려놓고 지금 이 호흡에 머물게 하소서. 내 안의 맑은 부처님 마음을 믿고 고요히 나아가게 하소서.',
  ],
  en: [
    'May my heart remain clear as a lotus today, offering quiet peace to everyone I meet. May hurry fade and gratitude remain.',
    'May wisdom and compassion guide each step today, gently dissolving worry and nurturing small acts of kindness.',
    'May all beings I encounter today be well, safe, and at ease. Grant me a patient ear and a warm smile.',
  ],
  es: [
    'Que mi corazón permanezca claro como un loto hoy, llevando paz sencilla a cada encuentro.',
    'Que la sabiduría y la compasión guíen mis pasos y disuelvan la prisa innecesaria.',
  ],
  fr: [
    'Que mon cœur demeure clair comme un lotus aujourd’hui, offrant une paix douce à chaque rencontre.',
    'Que la sagesse et la bienveillance éclairent chacun de mes pas aujourd’hui.',
  ],
  ru: [
    'Пусть моё сердце сегодня будет ясным, как лотос, принося тихий покой каждой встрече.',
    'Пусть мудрость и доброта мягко ведут каждый мой шаг, рассеивая суету.',
  ],
};

export const CATEGORY_BANKS = {
  ko: {
    connection: {
      title: '인연운 · 자비와 만남',
      summariesHigh: [
        '먼저 건넨 따뜻한 인사가 귀한 인연의 문을 여는 날',
        '부드러운 말 한마디에 상대의 마음이 활짝 열리는 흐름',
        '오랜 인연에서 반가운 소식이나 다정한 응원이 스미는 날',
      ],
      summariesNormal: [
        '서로의 다름을 한 걸음 물러나 인정할 때 평안해지는 날',
        '말을 조금 줄이고 귀를 열면 관계의 온기가 깊어지는 흐름',
        '가까운 가족·동료에게 작은 고마움을 전하기 좋은 날',
      ],
      details: [
        '인연은 억지로 붙잡기보다 따뜻한 마음으로 대할 때 자연스레 깊어집니다. 오늘 마주하는 사람에게 먼저 눈을 맞추고 부드럽게 인사해 보세요. 뜻밖에 큰 도움이 되거나 마음이 통하는 좋은 기운을 주고받게 됩니다.',
        '가까운 사이일수록 예의를 갖추고 다정한 말투를 쓰면 오해가 눈 녹듯 풀립니다. 오늘 연락이 망설여졌던 고마운 분이 있다면 짧은 안부를 먼저 건네 보세요. 작은 선연(좋은 인연)이 큰 기쁨으로 돌아옵니다.',
        '상대의 입장을 3초만 더 헤아려 주면 어색했던 분위기도 금세 훈훈해집니다. 내가 먼저 마음을 열면 상대도 방어를 풀고 진심으로 다가오는 날입니다.',
      ],
    },
    workWealth: {
      title: '재물 · 일운 · 복덕과 순리',
      summariesHigh: [
        '성실히 쌓아온 노력이 맑은 결실로 이어지는 복덕의 날',
        '욕심을 비우고 정성껏 임할수록 실속이 커지는 흐름',
        '막혔던 일의 실마리가 차분한 집중 속에서 풀리는 날',
      ],
      summariesNormal: [
        '서두르기보다 흐름을 살피며 내실을 다지기 좋은 날',
        '작은 지출을 점검하고 꼭 필요한 곳에 마음을 쓰는 흐름',
        '당장의 결과보다 과정의 정성에 집중할 때 복이 쌓이는 날',
      ],
      details: [
        '불교에서는 재물도 정직한 정성과 베풂(보시)이 쌓여 돌아오는 복덕으로 봅니다. 오늘은 큰 한 방을 노리기보다 지금 맡은 일 하나를 깔끔히 마무리하는 편이 훨씬 든든한 결실로 이어집니다.',
        '조급하게 결정하거나 남의 속도에 맞추려 애쓰지 않아도 괜찮습니다. 차분히 순리를 기다리며 준비를 다듬어 두면, 적절한 때가 왔을 때 자연스럽게 좋은 기회가 손에 들어옵니다.',
        '오늘 들어오는 작은 이득이나 여유가 있다면 주변과 커피 한 잔이라도 가볍게 나누어 보세요. 흘려보내는 넉넉한 마음이 더 맑은 재물의 흐름을 불러옵니다.',
      ],
    },
    mindBody: {
      title: '마음 · 건강운 · 고요와 쉼',
      summariesHigh: [
        '몸과 마음의 호흡이 고르게 맞물려 활력이 맑은 날',
        '가벼운 산책과 깊은 호흡이 하루의 컨디션을 지켜주는 흐름',
        '마음이 편안해 몸의 피로도 자연스레 풀리는 날',
      ],
      summariesNormal: [
        '잠시 멈추어 어깨와 미간의 긴장을 풀어주면 좋은 날',
        '따뜻한 물과 규칙적인 휴식으로 내 몸을 돌보아야 할 흐름',
        '생각이 많아질 때는 잠시 눈을 감고 호흡에 머물기 좋은 날',
      ],
      details: [
        '몸이 지치면 마음에도 작은 번뇌가 쉽게 찾아옵니다. 오늘은 틈틈이 기지개를 켜고 따뜻한 물이나 차를 마시며 몸의 긴장을 부드럽게 풀어 주세요. 10분간의 짧은 산책만으로도 머리가 한결 맑아집니다.',
        '지나간 일이나 내일의 걱정을 오늘 밤까지 끌어안지 마세요. 저녁에는 조명을 살짝 낮추고 편안한 호흡으로 하루를 정리하면, 내일 아침 훨씬 가볍고 밝은 안색으로 깨어나실 수 있습니다.',
        '스스로에게 너무 엄격한 잣대를 들이대기보다 “오늘도 충분히 잘했다”고 토닥여 주세요. 자비로운 마음은 남뿐만 아니라 나 자신에게 먼저 베푸는 것입니다.',
      ],
    },
  },
  en: {
    connection: {
      title: 'Connections & Compassion',
      summariesHigh: ['A warm greeting opens a meaningful door today'],
      summariesNormal: ['Gentle listening deepens trust and harmony'],
      details: ['Offer genuine kindness without rushing. A thoughtful message or patient ear creates lasting goodwill and draws supportive people closer.'],
    },
    workWealth: {
      title: 'Work, Merit & Flow',
      summariesHigh: ['Steady dedication brings clear, honest rewards'],
      summariesNormal: ['Patience and mindful care protect your long-term abundance'],
      details: ['Focus on completing one meaningful task with full care rather than chasing haste. Letting go of greed actually clarifies your best practical decisions.'],
    },
    mindBody: {
      title: 'Mind, Body & Stillness',
      summariesHigh: ['Balanced breath keeps your vitality bright and steady'],
      summariesNormal: ['A brief pause to soften your shoulders restores clarity'],
      details: ['Drink warm tea, step away from screens for a few minutes, and treat your body as a quiet sanctuary worthy of gentle care.'],
    },
  },
  es: {
    connection: { title: 'Vínculos y Compasión', summariesHigh: ['Un saludo cálido abre buenas afinidades hoy'], summariesNormal: ['Escuchar con calma fortalece tus relaciones'], details: ['Ofrece atención sincera y palabras suaves; la buena energía vuelve multiplicada.'] },
    workWealth: { title: 'Trabajo y Abundancia', summariesHigh: ['Tu constancia serena trae frutos claros'], summariesNormal: ['Esperar el ritmo adecuado protege tu bienestar'], details: ['Enfócate en hacer bien lo sencillo sin prisa; la serenidad guía mejores decisiones.'] },
    mindBody: { title: 'Cuerpo y Serenidad', summariesHigh: ['Tu respiración tranquila sostiene tu energía'], summariesNormal: ['Un descanso breve despeja la mente hoy'], details: ['Bebe agua tibia, relaja los hombros y date un pequeño respiro durante el día.'] },
  },
  fr: {
    connection: { title: 'Liens & Bienveillance', summariesHigh: ['Un geste chaleureux ouvre une belle rencontre'], summariesNormal: ['Une écoute calme renforce l’harmonie'], details: ['Parlez avec douceur et prenez le temps d’écouter ; la bienveillance rayonne autour de vous.'] },
    workWealth: { title: 'Travail & Abondance', summariesHigh: ['Votre constance porte des fruits justes'], summariesNormal: ['Avancer sans hâte protège votre équilibre'], details: ['Privilégiez la qualité d’un seul pas bien posé plutôt que la précipitation.'] },
    mindBody: { title: 'Corps & Sérénité', summariesHigh: ['Un souffle paisible soutient votre vitalité'], summariesNormal: ['Une courte pause détend l’esprit et le corps'], details: ['Buvez une boisson chaude et offrez-vous quelques minutes de silence bienfaisant.'] },
  },
  ru: {
    connection: { title: 'Связи и доброта', summariesHigh: ['Тёплое приветствие открывает добрые встречи'], summariesNormal: ['Спокойное внимание укрепляет доверие'], details: ['Проявите мягкость и искренний интерес к близким — доброе слово сегодня особенно ценно.'] },
    workWealth: { title: 'Дела и благополучие', summariesHigh: ['Спокойное усердие приносит честные плоды'], summariesNormal: ['Неспешный ритм бережёт ваш результат'], details: ['Не торопите события: внимательное завершение одного важного дела принесёт больше пользы, чем суета.'] },
    mindBody: { title: 'Душа и здоровье', summariesHigh: ['Ровное дыхание поддерживает ясность и силы'], summariesNormal: ['Короткая пауза мягко снимет усталость'], details: ['Выпейте тёплого чая, расслабьте плечи и подарите себе несколько минут тишины.'] },
  },
};
