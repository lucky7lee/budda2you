import { LanguageCode } from '../types/dharma';

/**
 * 심층 마음 수행 리포트(ExtraDharmaSection) 전용 대규모 조합 뱅크
 */

export const EXTRA_TIME_SLOTS_KO = {
  morning: {
    label: '아침 수행',
    timeRange: '06:00 ~ 11:00',
    summaries: [
      '맑은 호흡으로 하루의 서원을 세우는 청명한 시간',
      '새벽 이슬처럼 머리가 상쾌해 핵심 계획을 세우기 좋은 때',
      '따뜻한 물 한 잔과 함께 마음의 중심을 단단히 잡는 시간',
      '서두름을 덜어내고 부드럽게 하루의 물꼬를 트는 때',
      '맑은 초발심으로 중요한 일을 시작하기 가장 좋은 시간',
      '가벼운 기지개와 환한 미소가 하루의 복을 부르는 때',
    ],
    details: [
      '아침에 서두르기보다 물 한 잔과 세 번의 깊은 호흡으로 마음을 정돈하면 오전 일들이 막힘없이 풀립니다.',
      '머리가 가장 맑은 오전 시간대에 꼭 필요한 우선순위 2가지만 먼저 처리해 두면 하루 전체에 여유가 생깁니다.',
      '처음 마주치는 가족이나 동료에게 건네는 밝은 인사가 오전 내내 좋은 기운을 끌어당기는 등불이 됩니다.',
      '창문을 열어 신선한 공기를 들이며 오늘 하루 감사할 일 한 가지를 떠올려 보세요. 집중력이 또렷해집니다.',
      '복잡한 소식이나 알림을 보기 전, 나만의 고요한 5분을 먼저 챙기면 하루의 중심이 흔들리지 않습니다.',
    ],
  },
  afternoon: {
    label: '낮의 조화',
    timeRange: '11:00 ~ 16:00',
    summaries: [
      '인연과 소통하며 따뜻한 선업을 쌓기 좋은 시간',
      '유연한 경청과 배려가 협업의 실속을 키우는 때',
      '점심 이후 잠깐의 호흡으로 맑은 집중을 이어가는 시간',
      '반가운 연락이나 뜻밖의 좋은 실마리가 스미는 때',
      '서로의 다름을 조화롭게 아우르며 신뢰를 얻는 시간',
      '부드러운 말씨 하나로 막혔던 대화가 술술 풀리는 때',
    ],
    details: [
      '주변 사람들과 부드럽게 협력하기 좋은 때입니다. 급한 결론보다 상대의 이야기를 끝까지 들어주면 좋은 결과가 옵니다.',
      '점심 식사 후 5분만이라도 가볍게 걸으며 햇살을 쬐어 보세요. 오후의 피로가 씻기고 새로운 아이디어가 떠오릅니다.',
      '중요한 연락이나 미팅이 있다면 낮 시간대의 온화한 기운을 살려 미소와 함께 대화를 시작해 보세요.',
      '나른함이 찾아올 때는 차가운 자극보다 따뜻한 차 한 모금과 어깨 스트레칭이 훨씬 맑은 집중을 되찾아 줍니다.',
      '작은 부탁이나 질문에도 정성껏 응대하면 오후의 작은 친절이 큰 신뢰와 복연으로 돌아옵니다.',
    ],
  },
  evening: {
    label: '저녁 회향',
    timeRange: '16:00 ~ 20:00',
    summaries: [
      '하루의 긴장을 내려놓고 감사로 채우는 포근한 시간',
      '남은 일을 깔끔히 매듭짓고 마음을 정돈하는 때',
      '노을빛처럼 부드럽게 속도를 늦추며 나에게 돌아오는 시간',
      '가까운 이들과 따뜻한 식사와 온기를 나누기 좋은 때',
      '수고한 어깨를 토닥이며 작은 성취를 칭찬해 주는 시간',
      '바깥의 분주함을 문밖에 내려놓고 평안을 맞이하는 때',
    ],
    details: [
      '마음이 분주해질 수 있는 퇴근 무렵, 어깨 힘을 툭 풀고 오늘 잘해낸 작은 일들을 마음속으로 칭찬해 보세요.',
      '미처 다 끝내지 못한 일이 있더라도 자책하지 말고 내일 할 목록에 차분히 적어둔 뒤 마음을 놓아 주세요.',
      '저녁 식사 자리에서는 오늘 감사했던 일이나 즐거웠던 순간을 나누어 보세요. 집안의 기운이 한층 환해집니다.',
      '이동 중이나 귀갓길에 잠시 하늘을 올려다보며 길게 숨을 내쉬면 낮 동안 쌓인 긴장이 부드럽게 녹아내립니다.',
      '오늘은 무리한 약속보다 담백한 식사와 편안한 대화가 몸과 마음의 복덕을 가장 크게 채워 줍니다.',
    ],
  },
  night: {
    label: '밤의 고요',
    timeRange: '20:00 ~ 24:00',
    summaries: [
      '번뇌를 비우고 깊은 평온과 숙면에 드는 시간',
      '산사의 밤처럼 조용히 마음을 씻어내는 성찰의 때',
      '오늘의 작은 공덕을 회향하며 편안히 쉬어 가는 시간',
      '내일의 맑은 안색을 위해 고요한 쉼을 선물하는 때',
      '잔잔한 호흡과 함께 모든 걱정을 내려놓는 평안의 시간',
      '따뜻한 차와 침묵 속에서 내 안의 달빛을 만나는 때',
    ],
    details: [
      '휴대폰을 잠시 멀리 두고 조명을 낮춘 채 1분 싱잉볼 명상으로 하루를 고요히 마무리해 보세요.',
      '오늘 혹시 아쉬웠던 순간이 있다면 “좋은 배움이었다”고 가볍게 흘려보내고 편안한 마음으로 잠자리에 드세요.',
      '따뜻한 물로 샤워하거나 발을 따뜻하게 데워 주면 몸의 긴장이 풀리며 깊고 달콤한 숙면에 들 수 있습니다.',
      '잠들기 전 감사했던 일 딱 한 가지를 떠올리며 미소 짓는 습관이 내일 아침의 맑은 안색을 만들어 줍니다.',
      '밤늦은 고민은 대부분 피로가 만들어낸 그림자입니다. 생각의 스위치를 끄고 내일의 맑은 아침에 맡겨 두세요.',
    ],
  },
};

export const EXTRA_PRACTICE_POINTS_KO = {
  speech: [
    { highlight: '대답하기 전 한 박자만 여유를 두어 보세요', detail: '서두르지 않고 나지막한 목소리로 말하면 상대도 마음을 열고, 나 스스로도 후회 없는 하루를 보낼 수 있습니다.' },
    { highlight: '오늘 처음 건네는 말에 따뜻한 칭찬을 담아 보세요', detail: '진심이 담긴 짧은 인정과 격려는 상대의 하루를 밝히고, 나에게도 가장 맑은 복덕으로 되돌아옵니다.' },
    { highlight: '단정 짓는 말 대신 부드럽게 여쭤보는 말씨를 써 보세요', detail: '“이렇게 해야 해요”보다 “이렇게 해 보면 어떨까요?” 하는 열린 말투가 협력을 훨씬 부드럽게 만듭니다.' },
    { highlight: '불평이 나오려 할 때 감사할 점 한 가지를 먼저 찾아 보세요', detail: '말은 마음의 씨앗과 같아서, 감사의 언어를 쓸수록 주변의 인연과 기운도 함께 밝아집니다.' },
    { highlight: '누군가의 이야기를 끝까지 끊지 않고 경청해 보세요', detail: '말을 잘하는 것보다 따뜻하게 들어주는 것이 불교에서 가장 귀하게 여기는 자비의 대화법입니다.' },
    { highlight: '메신저나 짧은 인사에도 온기를 한 스푼 더해 보세요', detail: '딱딱한 단답 대신 “고맙습니다”, “평안한 하루 보내세요” 한 줄이 뜻밖의 귀한 호감을 불러옵니다.' },
  ],
  mind: [
    { highlight: '지나간 아쉬움은 하늘의 구름처럼 흘려보내세요', detail: '머릿속에 걱정이 떠오를 때 억지로 밀어내기보다 “아, 내가 지금 걱정하고 있구나” 하고 가볍게 알아차려 주는 것만으로 충분합니다.' },
    { highlight: '남과 비교하는 마음이 올라오면 내 호흡으로 돌아오세요', detail: '각자의 꽃이 피는 계절이 다르듯, 내 걸음의 속도를 존중할 때 가장 흔들리지 않는 평온이 찾아옵니다.' },
    { highlight: '완벽해야 한다는 기준을 오늘만 10% 낮추어 보세요', detail: '조금 빈틈이 있어도 괜찮다는 여유가 오히려 일의 효율과 마음의 건강을 함께 높여 줍니다.' },
    { highlight: '오지 않은 일을 미리 걱정하기보다 지금 눈앞에 머물러 보세요', detail: '지금 마시는 물의 온도, 발밑의 감각에 10초만 집중해도 막연한 불안이 신기하게 가라앉습니다.' },
    { highlight: '사소한 불편함을 만날 때 “잠시 숨 고르라는 신호구나” 여겨 보세요', detail: '신호등에 걸리거나 줄이 길어질 때 짜증 대신 세 번 깊이 호흡하는 짧은 명상 시간으로 바꾸어 보세요.' },
    { highlight: '오늘 하루만큼은 나 자신을 가장 다정한 벗처럼 대해 주세요', detail: '스스로를 자책하는 목소리를 부드럽게 멈추고 “오늘도 참 잘 버티고 있어” 하고 따뜻이 안아 주세요.' },
  ],
  action: [
    { highlight: '내 주변의 작은 정리 하나가 큰 복덕이 됩니다', detail: '책상 위를 깔끔히 정리하거나 신발을 가지런히 놓는 작은 정성 속에서 흐트러졌던 마음도 함께 반듯해집니다.' },
    { highlight: '오늘 만나는 이에게 3초의 작은 양보를 선물해 보세요', detail: '문을 잡아주거나 길을 비켜주는 소박한 베풂(보시)이 오늘 하루의 기운을 놀라울 만큼 맑게 열어 줍니다.' },
    { highlight: '식사할 때 첫 세 숟가락만 천천히 감사하며 드셔 보세요', detail: '음식이 내 앞에 오기까지의 수많은 인연을 잠깐 떠올리면 몸도 편안해지고 소화가 한결 가벼워집니다.' },
    { highlight: '하루 중 10분만 스마트폰 없이 가볍게 걸어 보세요', detail: '화면에서 시선을 거두고 바람과 햇살을 느끼며 걷는 것만으로도 머리의 피로가 말끔히 씻겨 나갑니다.' },
    { highlight: '미뤄 두었던 아주 작은 일 1가지를 오늘 깔끔히 매듭지어 보세요', detail: '마음 한구석에 걸려 있던 작은 숙제 하나를 끝내는 순간, 생각보다 훨씬 큰 개운함과 자신감이 찾아옵니다.' },
    { highlight: '안 쓰는 불을 끄고 물 한 컵을 아껴 쓰는 작은 자비를 실천해 보세요', detail: '모든 생명과 자연을 아끼는 소박한 습관이 내 삶의 복덕 그릇을 넓고 단단하게 키워 줍니다.' },
  ],
};

export const EXTRA_CONNECTION_TIPS_KO = [
  { summary: '먼저 웃으며 안부를 건넬 때 귀한 선연이 이어지는 날', tip: '상대의 부족함보다 좋은 점 한 가지를 먼저 바라봐 주세요. 내가 건넨 작은 이해심이 예상치 못한 따뜻한 도움으로 되돌아옵니다.' },
  { summary: '부드러운 경청이 오래갈 신뢰의 다리를 놓는 날', tip: '조언을 서두르기보다 “그동안 애쓰셨네요” 하고 공감해 주세요. 진심 어린 귀 기울임이 가장 깊은 인연을 만듭니다.' },
  { summary: '오랜 인연에서 따뜻한 응원과 반가운 소식이 스미는 날', tip: '문득 떠오르는 고마운 분이 있다면 오늘 망설이지 말고 짧은 안부를 전해 보세요. 기분 좋은 대화가 길게 이어집니다.' },
  { summary: '작은 나눔 하나가 훈훈한 화합의 물꼬를 트는 날', tip: '곁에 있는 동료나 가족에게 따뜻한 차나 작은 간식을 먼저 건네 보세요. 어색했던 공기도 금세 포근하게 녹아내립니다.' },
  { summary: '겸손히 한 걸음 물러설 때 오히려 큰 존중을 얻는 날', tip: '내 입장을 잠시 낮추고 상대의 의견을 존중해 주면, 뜻밖에 상대가 더 크게 내 편이 되어 주는 복된 흐름입니다.' },
  { summary: '진솔하고 담백한 태도가 좋은 도반을 불러들이는 날', tip: '억지로 잘 보이려 꾸미지 않아도 괜찮습니다. 있는 그대로의 정직하고 따뜻한 마음이 오늘 가장 큰 매력입니다.' },
];

export const TEMPLE_FOODS_LARGE: Record<LanguageCode, string[]> = {
  ko: [
    '향긋한 연잎밥과 구수한 된장국', '담백한 들깨 버섯탕', '제철 산나물 비빔밥',
    '따뜻한 단호박죽·팥죽', '부드러운 두부 간장 조림', '표고버섯 맑은 잔치국수',
    '고소한 연근 조림과 현미밥', '시원한 무나물과 시래기 된장국', '담백한 버섯 들깨 칼국수',
    '아삭한 도라지 무침과 잡곡밥', '따뜻한 배추 된장국과 나물 반찬', '고소한 잣죽·흑임자죽',
    '향긋한 취나물 밥과 달래 간장', '부드러운 애호박 볶음과 두부국', '정갈한 사찰 김밥과 미소국',
    '담백한 감자옹심이 수제비', '고소한 우엉 잡채와 맑은 국', '따뜻한 콩나물 국밥',
    '제철 버섯 솥밥과 김구이', '부드러운 순두부 맑은 탕', '고소한 메밀 전병과 채소 샐러드',
    '영양 가득 밤·대추 잡곡밥', '시원한 미역국과 구운 두부', '담백한 가지 덮밥',
  ],
  en: [
    'Lotus Leaf Rice & Doenjang Soup', 'Perilla Mushroom Stew', 'Seasonal Mountain Herb Bibimbap',
    'Warm Pumpkin Porridge', 'Braised Tofu & Seasonal Greens', 'Shiitake Clear Noodle Soup',
    'Braised Lotus Root & Brown Rice', 'Black Sesame Porridge', 'Warm Buckwheat Noodle Bowl',
    'Soft Tofu Clear Broth', 'Roasted Mushroom Rice Bowl', 'Warm Radish & Seaweed Soup',
  ],
  es: ['Arroz en hoja de loto', 'Sopa suave de setas', 'Bibimbap de verduras de temporada', 'Crema tibia de calabaza', 'Tofu estofado con hierbas', 'Fideos claros con shiitake'],
  fr: ['Riz en feuille de lotus', 'Velouté de champignons', 'Bibimbap aux herbes de montagne', 'Potage doux au potiron', 'Tofu braisé aux légumes', 'Bouillon clair aux shiitakés'],
  ru: ['Рис в листе лотоса', 'Нежный грибной суп', 'Овощной пибимпап с травами', 'Тёплый тыквенный суп-пюре', 'Тушёный тофу с зеленью', 'Лёгкий суп с шиитаке'],
};

export const TEMPLE_TEAS_LARGE: Record<LanguageCode, string[]> = {
  ko: [
    '은은한 연잎차', '따뜻한 국화차', '구수한 둥굴레차', '맑은 녹차 (작설차)',
    '향긋한 대추차', '부드러운 매실차', '고소한 현미녹차', '맑은 보리차',
    '향긋한 유자차', '은은한 감잎차', '따뜻한 생강꿀차', '담백한 메밀차',
    '향긋한 목련꽃차', '부드러운 루이보스차', '구수한 우엉차', '맑은 솔잎차',
    '향긋한 도라지차', '은은한 백련차', '따뜻한 모과차', '부드러운 캐모마일차',
  ],
  en: [
    'Lotus Leaf Tea', 'Warm Chrysanthemum Tea', 'Roasted Solomon’s Seal Tea', 'Clear Green Tea',
    'Sweet Jujube Tea', 'Roasted Buckwheat Tea', 'Warm Ginger-Honey Tea', 'Persimmon Leaf Tea',
    'White Lotus Blossom Tea', 'Gentle Chamomile Tea', 'Roasted Barley Tea', 'Fragrant Citron Tea',
  ],
  es: ['Té de hoja de loto', 'Infusión de crisantemo', 'Té verde suave', 'Té tibio de azufaifo', 'Té de trigo sarraceno', 'Manzanilla tibia'],
  fr: ['Thé de feuille de lotus', 'Infusion de chrysanthème', 'Thé vert clair', 'Infusion de jujube', 'Thé de sarrasin grillé', 'Camomille douce'],
  ru: ['Чай из листа лотоса', 'Тёплый чай с хризантемой', 'Мягкий зелёный чай', 'Чай с зизифусом', 'Гречишный чай', 'Тёплая ромашка'],
};

export const ZEN_MOTTOS_LARGE: Record<LanguageCode, string[]> = {
  ko: [
    '차가 식기 전에 한 모금 마시듯, 오늘의 평안도 지금 이 순간에 있습니다.',
    '달을 가리키는 손가락을 보지 말고, 하늘에 뜬 맑은 달을 보라.',
    '마음이 고요하면 바람 소리도 부처님의 법문으로 들립니다.',
    '한 걸음 늦추면 보이지 않던 길가의 작은 꽃이 눈에 들어옵니다.',
    '비운 찻잔에야 비로소 향기로운 새 차를 따를 수 있습니다.',
    '산은 산이요 물은 물이니, 있는 그대로를 담백하게 받아들이라.',
    '어제의 나를 용서하고 내일의 나를 믿으며, 오직 오늘의 한 걸음을 사랑하라.',
    '구름이 해를 가려도 해는 사라지지 않듯, 근심 너머의 평온은 언제나 그대로입니다.',
    '남의 밭을 부러워하기보다 내 마음 밭에 물 한 바가지 주는 것이 진짜 지혜다.',
    '발밑을 잘 살피면 넘어질 일이 없고, 마음을 잘 살피면 흔들릴 일이 없다.',
    '바람이 대나무를 스쳐 지나가도 대나무는 그 소리를 붙잡아 두지 않는다.',
    '작은 등불 하나로도 어두운 밤길 천 리를 넉넉히 걸어갈 수 있습니다.',
    '비 온 뒤에 땅이 더 단단해지듯, 지나온 수고가 오늘의 깊은 지혜가 됩니다.',
    '웃음은 돈 들지 않는 가장 훌륭한 보시요, 평온을 부르는 첫 번째 수행이다.',
    '내 안이 맑으면 시끄러운 저잣거리도 고요한 산사와 다름없습니다.',
    '붙잡으려 애쓸수록 멀어지고, 놓아줄 줄 알 때 비로소 온전히 내 것이 됩니다.',
    '오늘 내가 만난 가장 소중한 부처님은 지금 숨 쉬고 있는 바로 나 자신입니다.',
    '연꽃은 깨끗한 물이 아니라 진흙 속에서 피어나기에 더욱 아름답습니다.',
    '세상을 다 가지려 하면 가난해지고, 지금에 감사하면 온 세상이 내 것이 됩니다.',
    '한 번의 깊은 들숨으로 기운을 모으고, 한 번의 긴 날숨으로 번뇌를 떠나보내라.',
    '말이 줄어들수록 마음이 또렷해지고, 마음이 또렷해질수록 인연이 맑아집니다.',
    '꽃이 피는 데 서두름이 없듯, 나의 삶도 가장 알맞은 속도로 피어나고 있습니다.',
    '누군가를 위해 켜 둔 등불이 결국 내 발밑을 가장 먼저 환하게 비춥니다.',
    '고요한 밤하늘에 별이 빛나듯, 잠시 멈추는 순간 내 안의 지혜가 빛납니다.',
  ],
  en: [
    'Peace is already here—just like the warmth inside a freshly poured cup of tea.',
    'When the mind grows quiet, even the wind in the pines sounds like wisdom.',
    'Only an emptied teacup can welcome fresh, fragrant tea.',
    'Slowing down by one step reveals the quiet blossoms beside your path.',
    'The bamboo lets the wind pass through without clinging to the sound.',
    'Clouds hide the sun only briefly; your clear nature never fades.',
    'A lantern lit for someone else brightens your own footsteps first.',
    'The lotus blooms not in spotless glass, but with grace right amid life’s mud.',
    'Look beneath your feet and you will not stumble; look within your breath and you will not rush.',
    'Gratitude turns what we already have into more than enough.',
  ],
  es: ['Cuando la mente se aquieta, hasta el viento entre los pinos enseña sabiduría.', 'Solo una taza vacía puede recibir té fresco y aromático.', 'La linterna que enciendes para otro ilumina primero tus propios pasos.', 'El loto florece sin prisa en el momento justo.'],
  fr: ['Lorsque l’esprit s’apaise, même le vent dans les pins devient enseignement.', 'Seule une tasse vidée peut accueillir un thé nouveau.', 'La lanterne allumée pour autrui éclaire d’abord vos propres pas.', 'Le lotus fleurit sans hâte, exactement en sa saison.'],
  ru: ['Когда ум тих, даже ветер в соснах звучит как мудрое наставление.', 'Лишь в пустую чашку можно налить свежий ароматный чай.', 'Фонарь, зажжённый для другого, прежде всего освещает твой собственный путь.', 'Лотос раскрывается без спешки — точно в своё время.'],
};
