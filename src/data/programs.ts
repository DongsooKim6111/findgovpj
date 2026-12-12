// 제목에 "(예시)"가 붙은 항목은 화면 확인용 예시 데이터예요. 실제 공고가 아니에요.
// noticeId가 있는 항목은 실제 공고문을 요약한 페이지(notices.ts)와 연결돼요.

export type Category = '창업' | 'R&D' | '고용' | '수출' | '교육' | '문화'

export type Program = {
  id: string
  title: string
  agency: string
  category: Category
  target: string
  region: string
  amount: string
  startDate: string // YYYY-MM-DD
  endDate: string // YYYY-MM-DD
  summary: string
  tags: string[]
  noticeId?: string // 공고문 요약 페이지가 있으면 notices.ts의 id
}

export const CATEGORIES: Category[] = ['창업', 'R&D', '고용', '수출', '교육', '문화']

export const REGIONS = ['전국', '서울', '경기', '부산', '대구', '광주', '대전', '제주']

export const programs: Program[] = [
  {
    id: 'machinery-2026-2',
    title: '2026년도 2차 기계장비산업기술개발사업 신규지원 대상과제',
    agency: '산업통상부 · 한국산업기술기획평가원',
    category: 'R&D',
    target: '기업·대학·연구기관 등 (주관 기업은 법인 + 기업부설연구소 필수)',
    region: '전국',
    amount: '총 223억 원 · 17개 과제',
    startDate: '2026-08-19',
    endDate: '2026-09-09',
    summary: '주력산업 제조현장에 쓰일 업종별 제조AI와 기계·장비 핵심기술을 개발·실증하는 R&D 과제를 지원합니다.',
    tags: ['제조AI', 'AI팩토리', '기계장비', '실증'],
    noticeId: 'machinery-2026-2',
  },
  {
    id: 'p001',
    title: '예비창업자 사업화 지원 (예시)',
    agency: '예시 창업진흥 기관',
    category: '창업',
    target: '사업자 등록 전 예비창업자',
    region: '전국',
    amount: '최대 5,000만 원',
    startDate: '2026-12-01',
    endDate: '2027-01-15',
    summary: '아이디어를 가진 예비창업자에게 시제품 제작, 마케팅, 멘토링 비용을 지원합니다.',
    tags: ['시제품', '멘토링', '사업화'],
  },
  {
    id: 'p002',
    title: '초기 스타트업 기술개발 과제 (예시)',
    agency: '예시 기술정보 기관',
    category: 'R&D',
    target: '창업 7년 이내 중소기업',
    region: '전국',
    amount: '최대 1억 2,000만 원',
    startDate: '2026-11-20',
    endDate: '2026-12-26',
    summary: '신기술 개발 과제를 수행하는 초기 기업의 연구개발비 일부를 지원합니다.',
    tags: ['기술개발', '연구비'],
  },
  {
    id: 'p003',
    title: '청년 일자리 채용 장려금 (예시)',
    agency: '예시 고용지원 센터',
    category: '고용',
    target: '청년을 정규직으로 채용한 중소기업',
    region: '전국',
    amount: '1인당 월 최대 80만 원',
    startDate: '2026-10-01',
    endDate: '2026-12-31',
    summary: '만 15~34세 청년을 정규직으로 채용하고 6개월 이상 고용을 유지하면 인건비를 지원합니다.',
    tags: ['채용', '인건비', '청년'],
  },
  {
    id: 'p004',
    title: '수출 첫걸음 바우처 (예시)',
    agency: '예시 무역진흥 기관',
    category: '수출',
    target: '수출 실적 10만 달러 미만 기업',
    region: '전국',
    amount: '최대 3,000만 원 바우처',
    startDate: '2027-01-05',
    endDate: '2027-02-10',
    summary: '해외 마케팅, 통번역, 인증 취득 등에 쓸 수 있는 바우처를 제공합니다.',
    tags: ['해외진출', '바우처', '마케팅'],
  },
  {
    id: 'p005',
    title: '소상공인 디지털 전환 교육 (예시)',
    agency: '예시 소상공인 지원 센터',
    category: '교육',
    target: '소상공인 및 예비 소상공인',
    region: '서울',
    amount: '교육비 전액 무료',
    startDate: '2026-12-08',
    endDate: '2026-12-20',
    summary: '온라인 판매, SNS 마케팅, 키오스크 활용법을 배우는 8주 과정입니다.',
    tags: ['디지털', '온라인판매', '무료교육'],
  },
  {
    id: 'p006',
    title: '지역 문화콘텐츠 제작 지원 (예시)',
    agency: '예시 콘텐츠진흥 기관',
    category: '문화',
    target: '지역 기반 콘텐츠 제작사, 1인 창작자',
    region: '부산',
    amount: '최대 4,000만 원',
    startDate: '2026-11-15',
    endDate: '2026-12-15',
    summary: '지역의 이야기를 담은 영상, 웹툰, 게임 콘텐츠 제작비를 지원합니다.',
    tags: ['콘텐츠', '창작', '지역'],
  },
  {
    id: 'p007',
    title: '스마트공장 구축 지원 (예시)',
    agency: '예시 중소기업 지원 기관',
    category: 'R&D',
    target: '제조 중소기업',
    region: '경기',
    amount: '구축비의 최대 50%',
    startDate: '2026-12-10',
    endDate: '2027-01-31',
    summary: '생산 공정에 자동화 설비와 데이터 시스템을 도입하는 비용을 지원합니다.',
    tags: ['제조', '자동화', '스마트공장'],
  },
  {
    id: 'p008',
    title: '재도전 창업 패키지 (예시)',
    agency: '예시 창업진흥 기관',
    category: '창업',
    target: '폐업 경험이 있는 재창업자',
    region: '전국',
    amount: '최대 7,000만 원',
    startDate: '2026-09-01',
    endDate: '2026-10-15',
    summary: '실패 경험을 딛고 다시 창업하는 기업가에게 사업화 자금과 교육을 지원합니다.',
    tags: ['재창업', '사업화'],
  },
  {
    id: 'p009',
    title: '대학생 창업동아리 지원 (예시)',
    agency: '예시 청년창업 센터',
    category: '창업',
    target: '대학(원)생 창업동아리',
    region: '대전',
    amount: '팀당 최대 1,000만 원',
    startDate: '2027-02-01',
    endDate: '2027-03-15',
    summary: '창업 아이템을 검증하려는 대학생 팀에 활동비와 전문가 코칭을 제공합니다.',
    tags: ['대학생', '동아리', '코칭'],
  },
  {
    id: 'p010',
    title: '중장년 재취업 훈련 (예시)',
    agency: '예시 고용지원 센터',
    category: '고용',
    target: '만 40세 이상 구직자',
    region: '광주',
    amount: '훈련비 지원 + 월 훈련수당',
    startDate: '2026-12-01',
    endDate: '2027-01-10',
    summary: '재취업을 준비하는 중장년층에게 직무 훈련과 취업 연계를 지원합니다.',
    tags: ['재취업', '직무훈련', '중장년'],
  },
  {
    id: 'p011',
    title: '관광 스타트업 육성 (예시)',
    agency: '예시 관광 지원 기관',
    category: '문화',
    target: '관광 분야 창업 5년 이내 기업',
    region: '제주',
    amount: '최대 6,000만 원',
    startDate: '2026-12-05',
    endDate: '2027-01-05',
    summary: '새로운 여행 서비스와 관광 콘텐츠를 만드는 스타트업의 성장을 지원합니다.',
    tags: ['관광', '스타트업', '여행'],
  },
  {
    id: 'p012',
    title: '해외 전시회 참가 지원 (예시)',
    agency: '예시 무역진흥 기관',
    category: '수출',
    target: '수출 희망 중소·중견기업',
    region: '대구',
    amount: '부스비·운송비 최대 70%',
    startDate: '2026-11-01',
    endDate: '2026-12-18',
    summary: '해외 전문 전시회에 참가하는 기업의 부스 임차료와 물품 운송비를 지원합니다.',
    tags: ['전시회', '해외진출'],
  },
]
