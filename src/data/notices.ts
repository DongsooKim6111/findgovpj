// 공고문(HWP 등)을 읽고 정리한 요약 데이터입니다.
// 새 공고를 추가할 때는 notices 배열에 항목을 하나 더 넣으면 요약 페이지가 생깁니다.

export type NoticeTask = {
  no: number
  field: string
  title: string
  lead: string
  budget: number // 백만 원
  months: number
  type: '혁신제품' | '원천기술'
  focus?: boolean // 물류자동화·OHT 관련 여부를 직접 지정 (없으면 제목 키워드로 자동 판단)
}

export type Notice = {
  id: string
  title: string
  noticeNo: string
  ministry: string
  agency: string
  announcedAt: string // YYYY-MM-DD
  applyStart: string
  applyEnd: string
  applyEndTime: string
  applyUrl: string
  sourceFile: string
  oneLiner: string
  keyFacts: { label: string; value: string; sub?: string }[]
  purpose: { name: string; text: string }[]
  budget: { name: string; amount: string; count: string }[]
  periodNotes: string[]
  fundingRates: { org: string; original: string; innovative: string; cash: string }[]
  fundingNotes: string[]
  eligibility: string[]
  exclusions: string[]
  tasks: NoticeTask[]
  evaluation: { item: string; score: number; detail: string }[]
  passRule: string
  bonuses: string[]
  penalties: string[]
  schedule: { step: string; when: string }[]
  documents: { name: string; required: boolean; who: string }[]
  tips: string[]
  contacts: { label: string; value: string }[]
}

export const notices: Notice[] = [
  {
    id: 'machinery-2026-2',
    title: '2026년도 2차 기계장비산업기술개발사업 신규지원 대상과제 공고',
    noticeNo: '산업통상부 공고 제2026-540호',
    ministry: '산업통상부',
    agency: '한국산업기술기획평가원(KEIT)',
    announcedAt: '2026-08-10',
    applyStart: '2026-08-19',
    applyEnd: '2026-09-09',
    applyEndTime: '18:00',
    applyUrl: 'https://www.iris.go.kr',
    sourceFile: '2026년도 제2차 기계장비산업기술개발사업 신규지원 대상과제 공고.hwp',
    oneLiner:
      '반도체·자동차·조선 등 주력산업 제조현장에 쓰일 업종별 제조AI와 기계·장비 핵심기술을 개발·실증할 연구개발과제 17개를 뽑는 공고예요.',
    keyFacts: [
      { label: '총 공고예산', value: '223억 원', sub: '제조기반생산시스템 198억 + 제조장비실증 25억' },
      { label: '신규 과제 수', value: '17개', sub: 'AI팩토리 15개 + 지능화실증 2개' },
      { label: '과제당 지원', value: '10억~16억 원', sub: '정부지원연구개발비 기준' },
      { label: '접수 마감', value: '2026.09.09 (수) 18:00', sub: 'IRIS 온라인 접수만 가능' },
    ],
    purpose: [
      {
        name: '제조기반생산시스템',
        text: '반도체·자동차·조선 등 주력산업 경쟁력을 높이기 위해 업종별 특화 제조AI와 기계·장비 핵심부품·시스템 기술을 개발해요.',
      },
      {
        name: '제조장비실증',
        text: '이미 개발된 기계·장비 핵심부품과 제조AI 기술을 실제 제조현장에 도입해 검증(PoC)하고 확산 생태계를 만들어요.',
      },
    ],
    budget: [
      { name: '제조기반생산시스템', amount: '198억 원', count: '15개 과제' },
      { name: '제조장비실증', amount: '25억 원', count: '2개 과제' },
    ],
    periodNotes: [
      '협약은 과제의 전체 연구개발기간에 대해 한 번에 체결해요.',
      '제조기반생산시스템: 2026년(1차년도) 개발기간 9개월, 전체 기간은 과제별로 28~40개월이에요.',
      '제조장비실증: 2026년 단년도, 개발기간 12개월이에요.',
    ],
    fundingRates: [
      { org: '중소기업', original: '75% 이하', innovative: '67% 이하', cash: '10% 이상' },
      { org: '중견기업', original: '70% 이하', innovative: '50% 이하', cash: '13% 이상' },
      { org: '대기업 (중소·중견 아님)', original: '50% 이하', innovative: '33% 이하', cash: '15% 이상' },
      { org: '그 외 (대학·연구기관 등)', original: '100% 이하', innovative: '100% 이하', cash: '필요시 부담' },
    ],
    fundingNotes: [
      '수요기업으로 참여하는 공동연구개발기관은 기업 규모와 관계없이 중소기업 기준을 적용할 수 있어요.',
      '평균매출액 3천억 원 미만 중견기업도 중소기업 기준으로 지원받을 수 있어요.',
      '산업위기지역 소재 중소기업은 정부지원 비율을 80% 이하까지, 중견기업(혁신제품형)은 65% 이하까지 올릴 수 있어요.',
      '영리기관 참여연구원 인건비는 현물이 원칙이지만, 신규 채용 인력(2026.02.10 이후 채용)과 창업 7년 이내 중소기업 인력 등은 현금으로 잡을 수 있어요.',
      '청년인력(만 34세 이하)을 기본 채용 인원보다 더 뽑으면 그만큼 기관부담 현금을 현물로 바꿀 수 있어요.',
    ],
    eligibility: [
      '기업, 대학, 연구기관, 연구조합, 사업자단체, 의료기관 등 산업기술혁신촉진법에 해당하는 기관이 신청할 수 있어요.',
      '주관연구개발기관이 기업이면 접수 마감일 기준 법인사업자여야 해요.',
      '주관 기업은 선정평가 전까지 기업부설연구소(한국산업기술진흥협회 인정서 기준)를 갖추고 있어야 해요.',
      '국외기관도 연구개발기관이나 연구개발기관 외 기관으로 참여할 수 있어요.',
      '참여연구자는 인건비계상률 10% 이상, 동시 수행 과제 5개 이내(책임자로서는 3개 이내)여야 해요.',
    ],
    exclusions: [
      '국가연구개발사업 참여제한 중인 기관·기관장·연구책임자',
      '부도, 국세·지방세 체납처분, 채무불이행자 등록, 파산·회생절차 개시 신청 (예외 규정 있음)',
      '최근 3개 회계연도 연속 부채비율 500% 이상 또는 유동비율 50% 이하 (신용등급 BBB 이상, 업력 5년 미만 등은 예외)',
      '최근 회계연도 말 자본전액잠식, 외부감사 의견 "의견거절" 또는 "부적정"',
      '한계기업인 주관기관이 산업통상부 과제를 기준(중견 4개, 중소 2개)보다 많이 수행 중인 경우',
    ],
    tasks: [
      { no: 1, field: 'AI팩토리', title: '도료용 합성수지 공정 생산성·안전성 향상을 위한 통합 의사결정 AI 솔루션 개발', lead: '중소/중견기업', budget: 1300, months: 28, type: '혁신제품' },
      { no: 2, field: 'AI팩토리', title: '반도체 장비 난삭부품의 초음파 복합 가공 기반 자율 공정 운영 시스템 개발', lead: '중소/중견기업', budget: 1100, months: 28, type: '혁신제품' },
      { no: 3, field: 'AI팩토리', title: '전기로 고위험 작업 대체와 생산성 향상을 위한 AI자율운영 시스템 개발', lead: '기업', budget: 1400, months: 40, type: '혁신제품' },
      { no: 4, field: 'AI팩토리', title: '실시간 결함 검출 연계 대형 권취 환편기 AI 자율제조 시스템 개발', lead: '중소/중견기업', budget: 1100, months: 28, type: '혁신제품' },
      { no: 5, field: 'AI팩토리', title: '중대형 모터 하우징 용접·검사 AI 기반 자율작업 시스템 개발', lead: '중소/중견기업', budget: 1200, months: 40, type: '혁신제품' },
      { no: 6, field: 'AI팩토리', title: '초고전력 AI 데이터센터 대응 고신뢰성 구리·알루미늄 전력 케이블 제조 공정 자율화 및 AI 기반 품질 보증 플랫폼 개발', lead: '중소/중견기업', budget: 1400, months: 40, type: '혁신제품' },
      { no: 7, field: 'AI팩토리', title: 'AI 기반 고강도 후판 고품질/고효율 절단공정 자율제조 기술 개발', lead: '중소/중견기업', budget: 1300, months: 40, type: '혁신제품' },
      { no: 8, field: 'AI팩토리', title: 'Physical AI 기반 신발 자율제조 시스템 개발 및 실증', lead: '기업', budget: 1500, months: 40, type: '혁신제품' },
      { no: 9, field: 'AI팩토리', title: '가전제품 모델 체인지 대응 프레스 공정 AI 자율제조 시스템 개발 및 실증', lead: '기업', budget: 1400, months: 28, type: '혁신제품' },
      { no: 10, field: 'AI팩토리', title: '다품종 가변 가전제조 공급망 내 제조품질 고도화를 위한 자율제조 통합솔루션 개발', lead: '기업', budget: 1400, months: 40, type: '혁신제품' },
      { no: 11, field: 'AI팩토리', title: '자동차 고정밀 가공부품 Zero-Defect 구현을 위한 멀티모달 AI 기반 자율품질 기술 개발', lead: '중소/중견기업', budget: 1300, months: 40, type: '혁신제품' },
      { no: 12, field: 'AI팩토리', title: '자동차 와이어링 하네스 검사공정 자율화를 위한 멀티모달 AI 자율 검사시스템 개발', lead: '중소/중견기업', budget: 1000, months: 28, type: '혁신제품' },
      { no: 13, field: 'AI팩토리', title: '제조 AI 연합학습 핵심기술 및 운영 시스템 개발 및 실증', lead: '제한없음', budget: 1300, months: 40, type: '원천기술' },
      { no: 14, field: 'AI팩토리', title: '제조 노하우 유출 방지를 위한 AI 보안성 강화 사이버 보안 기술 개발', lead: '중소/중견기업', budget: 1600, months: 40, type: '혁신제품' },
      { no: 15, field: 'AI팩토리', title: '복합 조립공정 특화 경량 제조 파운데이션 모델 개발 및 실증', lead: '제한없음', budget: 1500, months: 40, type: '원천기술' },
      { no: 16, field: '지능화실증', title: 'AI 기반 정밀 동력전달 부품의 품질 균일화 및 설비 예지보전 기술 실증', lead: '중소/중견기업', budget: 1250, months: 12, type: '혁신제품' },
      { no: 17, field: '지능화실증', title: '유제품 성형 공정 품질편차 최소화를 위한 지능형 설비운영 시스템 실증', lead: '중소/중견기업', budget: 1250, months: 12, type: '혁신제품' },
    ],
    evaluation: [
      { item: '기술성', score: 40, detail: '목표와 연구개발의 도전성·창의성(35), 연구방법·추진전략의 충실성(5)' },
      { item: '연구역량', score: 20, detail: '연구책임자 전문성, 참여연구진 구성, 연구시설·장비 등 인프라' },
      { item: '사업화 및 경제성', score: 40, detail: '사업화 실적(15), 사업화 계획·의지(10), 경제성(10), 지역 파급효과(5)' },
    ],
    passRule:
      '70점 이상이면 "지원가능과제"예요. 다만 예산을 넘으면 점수가 높은 순으로 선정되고, 동점이면 기술성 → 사업화 및 경제성 → 감점 순으로 비교해요.',
    bonuses: [
      'M.AX 전문기업(KEIT 확인서 제출)이 주관 또는 공동기관으로 참여하면 +1점',
      '수도권 밖 제조기업이 참여해 자기 생산현장에 AI 솔루션을 실제로 적용·실증하면 최대 +5점 (형식적 참여는 인정 안 됨)',
    ],
    penalties: [
      '최근 3년 안에 국가연구개발혁신법 제32조 제1항 제3호 사유로 제재를 받은 경우 -3점',
      '최근 3년 안에 정당한 사유 없이 과제 수행을 포기한 경우 -3점 (2024년 예산 감액으로 중단된 과제는 제외)',
      '제재부가금이나 환수금을 아직 내지 않은 경우 -3점',
      '감점은 모두 합쳐 최대 5점까지만 적용돼요.',
    ],
    schedule: [
      { step: '공고', when: '8월 10일' },
      { step: '양식 교부', when: '8월 18일 ~ 9월 9일' },
      { step: '온라인 접수', when: '8월 19일 ~ 9월 9일 18:00' },
      { step: '사전검토 (KEIT)', when: '9월' },
      { step: '계획서 평가·연구비 적정성 검토', when: '9월' },
      { step: '신규과제 확정', when: '9월' },
      { step: '결과 통보·이의신청', when: '9~10월' },
      { step: '협약 체결·연구비 지급', when: '10월' },
    ],
    documents: [
      { name: '연구개발계획서 (hwp)', required: true, who: '주관기관' },
      { name: '기업부설연구소 인정서', required: true, who: '주관기관' },
      { name: '연구책임자 재직증명서', required: true, who: '주관 + 공동기관' },
      { name: '기관 대표의 참여의사 확인서', required: true, who: '주관 + 공동기관' },
      { name: '개인정보 및 과세정보 제공활용동의서', required: true, who: '주관 + 공동기관' },
      { name: '연구윤리·청렴 및 보안서약서', required: true, who: '주관 + 공동기관' },
      { name: '신청자격 적정성 확인서', required: true, who: '주관 + 공동기관' },
      { name: '연구수행총량·동시수행 과제수 준수 확약서', required: true, who: '주관기관' },
      { name: '회계감사보고서 또는 재무제표 (최근 3년)', required: true, who: '영리기관 (상장사·비영리 제외)' },
      { name: '우대·감점사항 확인서', required: false, who: '해당 시' },
      { name: '수요기업 확약서', required: false, who: '해당 시' },
      { name: '비공개과제 신청서', required: false, who: '해당 시' },
    ],
    tips: [
      '대표자와 참여연구자 모두 국가연구자번호 발급과 IRIS 회원가입이 필요하고, 연구책임자는 S-ROME 가입도 해야 해요.',
      '실명인증은 평일 18시까지만 돼요. 마감일에는 접속이 몰리니 미리 제출하세요. 18시가 지나면 수정·제출이 불가능해요.',
      '전산 입력과 서류 업로드에 최소 1시간 이상 걸릴 수 있어요.',
      '주관기관인 중소기업은 사업 시작 2년 안에 특허전략 수립비를 반드시 잡아야 해요.',
      '3천만 원 이상 연구장비를 사거나 빌리면 활용계획서를 따로 내야 해요.',
      '과제 차별성 미흡 제기 기간: 8월 18일 ~ 9월 9일 (KEIT AI기계로봇실에 공문 제출)',
    ],
    contacts: [
      { label: '온라인 접수 (IRIS 고객센터)', value: '1877-2041' },
      { label: '산업기술 R&D 상담콜센터', value: '1544-6633' },
      { label: '평가 일정·절차 (KEIT AI기계로봇실)', value: '053-718-8276' },
      { label: '과제 기획의도 (피지컬AI PD)', value: '053-718-8381' },
    ],
  },
]
