/* ==========================================================================
   KorPack Supply — Interactive Capabilities, EN/KO i18n, and RFQ Flow
   ========================================================================== */

const PRODUCT_LINES = [
  {
    id: 'pouches',
    selectValue: 'Custom Laminated Stand-up Pouches',
    image: 'assets/prod-pouches.jpg',
    alt: {
      en: 'Matte charcoal, slate-navy, and matte-white custom laminated stand-up pouches and flat-bottom coffee bags',
      ko: '무광 차콜, 슬레이트 네이비, 화이트 스탠드업 및 방형 합지 파우치',
    },
    tab: { en: 'Stand-up pouches', ko: '스탠드업·합지 파우치' },
    title: {
      en: 'Custom laminated stand-up and flat-bottom pouches',
      ko: '스탠드업·방형 맞춤 합지 파우치',
    },
    desc: {
      en: 'Shelf-ready stand-up, box-bottom, and gusseted pouches printed up to 10 colors via rotogravure or short-run digital print for specialty coffee, supplements, functional powders, snacks, and pet treats.',
      ko: '스페셜티 커피, 건강기능식품, 파우더, 스낵, 펫 간식용 스탠드업·방형(박스형)·가제트 파우치입니다. 그라비아(최대 10도)와 소량 디지털 인쇄 모두 취급합니다.',
    },
    specs: {
      en: [
        'Matte, soft-touch, spot gloss, and metallic finishes',
        'One-way degassing coffee valves, press-to-close, and pocket zippers',
        'PET/AL/PE, PET/VMPET/PE, and recyclable mono-PE barrier structures',
      ],
      ko: [
        '무광, 소프트터치, 부분 유광, 메탈릭 후가공',
        '커피 원웨이 가스배출 밸브, 일반 지퍼 및 포켓 지퍼 사양',
        'PET/AL/PE, PET/VMPET/PE 및 재활용 단일 PE 원단 구조',
      ],
    },
    moqLabel: { en: 'Typical MOQ', ko: '기본 MOQ' },
    moqValue: { en: '5,000–10,000+ pcs', ko: '5,000~10,000매' },
    tableSpecs: {
      en: 'Rotogravure up to 10 colors, digital trials, degassing valves, zippers, mono-PE',
      ko: '그라비아 최대 10도·소량 디지털, 원웨이 밸브, 지퍼백, 재활용 PE',
    },
  },
  {
    id: 'films',
    selectValue: 'High-Barrier Films',
    image: 'assets/prod-films.jpg',
    alt: {
      en: 'Multi-layer metallized foil and clear laminated high-barrier rollstock film reels',
      ko: '다층 알루미늄 및 투명 고차단 배리어 롤스톡 필름',
    },
    tab: { en: 'Barrier films', ko: '고차단 배리어 필름' },
    title: {
      en: 'High-barrier rollstock and lidding films',
      ko: '고차단 배리어 필름 및 롤스톡',
    },
    desc: {
      en: 'Multi-layer barrier rollstock and lidding films built for high-speed VFFS, HFFS, stick-pack, and sachet filling lines with tight gauge tolerance and consistent heat-seal integrity.',
      ko: '고속 자동 포장기(VFFS·HFFS), 스틱팩, 사쉐 충진 라인용 다층 배리어 롤 필름 및 리드지입니다. 균일한 두께 편차와 안정적인 실링 강도를 유지합니다.',
    },
    specs: {
      en: [
        'Ultra-low OTR and WVTR foil, EVOH, and ALOX barrier structures',
        'High-heat retort, frozen, and hot-fill sealant formulations',
        'FDA 21 CFR Compliant Materials and solvent-free lamination options',
      ],
      ko: [
        '알루미늄·EVOH·ALOX 기반 저투습·저산소차단 원단',
        '레토르트, 냉동, 고온 충진용 실란트 사양',
        'FDA 21 CFR 적합 원단 및 무용제 합지 대응',
      ],
    },
    moqLabel: { en: 'Slitting spec', ko: '공급 사양' },
    moqValue: { en: 'Custom widths, 3"/6" cores', ko: '맞춤 슬리팅 폭, 3"/6" 지관' },
    tableSpecs: {
      en: 'EVOH, ALOX, foil barrier rollstock for VFFS/HFFS, retort and stick-pack grades',
      ko: 'EVOH·ALOX·알루미늄 배리어 롤스톡, VFFS/HFFS 및 스틱팩·레토르트',
    },
  },
  {
    id: 'spouts',
    selectValue: 'Spout Pouches',
    image: 'assets/prod-spouts.jpg',
    alt: {
      en: 'Matte-white and slate-blue liquid spout pouches with top-center and corner tamper-evident caps',
      ko: '상단 중앙 및 코너 스파우트 캡이 적용된 액상 리필 스파우트 파우치',
    },
    tab: { en: 'Spout pouches', ko: '스파우트 파우치' },
    title: {
      en: 'Leak-tested spout pouches for liquids and refills',
      ko: '액상 및 리필용 스파우트 파우치',
    },
    desc: {
      en: 'Engineered for beverages, functional gels, sauces, baby food, and personal care refills, reducing ocean freight weight and resin volume compared with rigid bottles.',
      ko: '음료, 기능성 젤, 소스, 이유식, 화장품 리필용 액상 파우치입니다. 경질 용기 대비 해상 운임과 플라스틱 사용량을 줄이는 미국 리필 시장 주력 품목입니다.',
    },
    specs: {
      en: [
        'Top-center and corner fitments (8.6mm to 33mm spout diameters)',
        'Tamper-evident, flip-top, and child-safe anti-choke caps',
        'Burst, drop, and vacuum leak checks conducted per production lot',
      ],
      ko: [
        '상단 중앙 및 코너 스파우트 (8.6mm~33mm 구경)',
        '변조방지 캡, 플립탑 캡, 어린이 안전캡 적용',
        '로트별 파열·낙하·진공 누수 검수 진행',
      ],
    },
    moqLabel: { en: 'Capacity range', ko: '제작 용량' },
    moqValue: { en: '50ml–5L custom volumes', ko: '50ml~5L 맞춤 용량' },
    tableSpecs: {
      en: '8.6mm–33mm center/corner fitments, tamper-evident and child-safe caps',
      ko: '8.6~33mm 중앙·코너 스파우트, 변조방지·어린이 안전캡, 로트별 누수 검수',
    },
  },
  {
    id: 'cosmetic',
    selectValue: 'Cosmetic & Skincare Packaging',
    image: 'assets/prod-cosmetic.jpg',
    alt: {
      en: 'Korean frosted cosmetic airless pump bottles, glass dropper bottle, matte PETG jars, and soft-touch cosmetic tubes',
      ko: '한국산 에어리스 펌프 병, 스포이드 병, PETG 크림 자, 화장품 튜브 패키지',
    },
    tab: { en: 'Cosmetic packaging', ko: '화장품·스킨케어 용기' },
    title: {
      en: 'Airless pumps, bottles, jars, and cosmetic tubes',
      ko: '에어리스 펌프, 용기, 크림 자 및 화장품 튜브',
    },
    desc: {
      en: 'Direct access to South Korea cosmetic packaging converters producing precision airless pumps, dropper bottles, PCR jars, soft-touch PE/ABL tubes, and foil sample sachets.',
      ko: '미국 인디·중견 뷰티 브랜드 대상 화장품 용기 및 부자재 수출 소싱입니다. 에어리스 펌프, PE/ABL 튜브, 스포이드 병, 크림 자, 샘플 파우치 등 OEM/ODM에 대응합니다.',
    },
    specs: {
      en: [
        'Airless pump bottles, glass droppers, PCR jars, and squeeze tubes',
        'In-house silk-screen printing, hot stamping, frosting, and UV coating',
        'Produced by CGMP and ISO 22716-aligned Korean specialists',
      ],
      ko: [
        '에어리스 펌프, 드로퍼 병, PCR 자, 화장품 튜브',
        '실크 인쇄, 금박(핫스탬핑), 부식, UV 코팅 후가공',
        'CGMP 및 ISO 22716 기준 국내 전문 제조사 생산',
      ],
    },
    moqLabel: { en: 'Tooling options', ko: '금형 대응' },
    moqValue: { en: 'Stock & custom molds', ko: '기성·신규 금형 협의' },
    tableSpecs: {
      en: 'Airless pumps, droppers, PCR jars, PE/ABL tubes, silk-screen & hot stamping',
      ko: '에어리스 펌프·드로퍼·PCR 자·튜브, 실크인쇄·금박·UV 코팅 후가공',
    },
  },
];

const I18N = {
  en: {
    _title: 'KorPack Supply | Direct South Korea Packaging Sourcing for US Brands & Distributors',
    nav_capabilities: 'Capabilities',
    nav_compliance: 'Compliance & FTA',
    nav_workflow: 'Workflow',
    nav_contact: 'Sample kit',
    nav_cta: 'Request sample kit',

    hero_title: 'Direct South Korea packaging sourcing',
    hero_copy: 'Certified Korean partner factories producing stand-up pouches, barrier films, spout pouches, and cosmetic packaging for US brands and distributors.',
    hero_cta: 'Request sample kit',

    cap_heading: 'Four core packaging lines from South Korea',
    cap_intro: 'We pair US packaging distributors and consumer brands with specialized Korean partner converters across flexible and cosmetic packaging.',
    cap_request_cta: 'Request samples for this line',
    th_line: 'Product line',
    th_specs: 'Structures and finishing',
    th_moq: 'Typical MOQ / spec',

    comp_heading: 'Built for US import compliance and consistent runs',
    comp_p1: 'South Korea’s Gyeonggi industrial corridor is home to established packaging converters supplying global food, coffee, and K-beauty brands, though most domestic factories operate without dedicated English export desks.',
    comp_p2: '<span translate="no">KorPack Supply</span> bridges that gap directly on the ground, coordinating factory matching, English specifications, pre-shipment checks, and US export documentation.',

    m1_val: '45+',
    m1_label: 'Pre-screened Korean Partner Plants',
    m2_val: '100%',
    m2_label: 'South Korea Production',
    m3_val: '24h',
    m3_label: 'Initial Response',
    m4_val: '0% KORUS Duty',
    m4_label: 'Base Tariff & MPF Exemption',

    p1_title: 'KORUS FTA Origin Support',
    p1_desc: 'We provide KORUS FTA Certificate of Origin (C/O) documentation per shipment, eliminating base MFN duties (3%–5.3% to 0%) and waiving the 0.3464% CBP Merchandise Processing Fee (MPF), subject to applicable U.S. federal surcharges.',
    p2_title: 'Partner Factory QC Standards',
    p2_desc: 'Manufactured at Certified Korean Partner Facilities (<span translate="no">ISO 9001</span>, <span translate="no">ISO 22000</span>, <span translate="no">CGMP</span>). Partner facilities perform pre-shipment seal-strength, leak/drop, dimensional, and print color checks under their quality systems, supported by pre-shipment photo and video verification.',
    p2_standards: 'ISO 9001 · ISO 22000 · CGMP · KORUS FTA C/O · FDA 21 CFR Compliant Materials',
    p3_title: 'Production Lead Time (FOB Korea)',
    p3_desc: 'Standard production typically takes 3–4 weeks (<span translate="no">FOB</span> Korea) after artwork and tooling approval (custom molds/peak seasons quoted separately), with direct ocean and air freight from Busan/Incheon to major US ports.',
    p4_title: 'Dedicated English Export Management',
    p4_desc: 'Work with one responsive English-speaking export manager in Korea covering dieline checks, prepress proofs, hygienic cosmetic packaging, FDA 21 CFR Compliant Materials, flexible trial <span translate="no">MOQ</span>s, and US customs paperwork.',

    wf_heading: 'From stock samples to US port delivery',
    wf_intro: 'A predictable four-step workflow designed for US packaging distributors, roasters, and skincare brands.',
    s1_title: 'Spec review and stock samples',
    s1_desc: 'Share target dimensions, barrier requirements, and volume. We match partner plants and coordinate stock samples for physical evaluation.',
    s2_title: 'Initial sourcing feedback and proof',
    s2_desc: 'Receive initial sourcing feedback and itemized <span translate="no">FOB</span>/<span translate="no">DDP</span> quote timeline within 1 business day, followed by dieline prepress verification and print proof approval.',
    s3_title: 'Production and lot QC',
    s3_desc: 'Typical 3–4 weeks production lead time (<span translate="no">FOB</span> Korea) at certified partner facilities with pre-shipment photo and video verification.',
    s4_title: 'KORUS FTA shipping',
    s4_desc: 'Ocean or air freight from Busan and Incheon with commercial invoice, packing list, and <span translate="no">KORUS FTA</span> Certificate of Origin.',

    rfq_heading: 'Request a sample kit or custom quote',
    rfq_intro: 'Evaluating a Korean packaging partner or quoting an upcoming SKU? Share your target line and volume for initial sourcing feedback within one business day.',
    desk_name: 'Jaemin Chun',
    desk_role: 'Founder & Export Management · <span translate="no">KorPack Supply</span>',
    btn_copy_email: 'Copy email',
    desk_loc_label: 'Location:',
    desk_loc_val: 'Gyeonggi-do, Republic of Korea',
    desk_hours_label: 'Support:',
    desk_hours_val: 'US Business Hours Overlap Support',
    desk_sla_label: 'Initial response:',
    desk_sla_val: 'Within 1 business day (24h)',

    form_title: 'Sample kit and RFQ inquiry',
    form_sub: 'Submit directly below for initial sourcing feedback from <strong translate="no">jaemin@korpacksupply.com</strong> within one business day.',
    lbl_company: 'Company or brand name *',
    ph_company: 'e.g., Pacific Packaging Co.',
    lbl_name: 'Your name *',
    ph_name: 'e.g., Alex Morgan',
    lbl_email: 'Work email *',
    ph_email: 'e.g., alex@pacificpackaging.com',
    lbl_btype: 'Business type',
    opt_bt1: 'US Packaging Distributor / Broker',
    opt_bt2: 'Indie Beauty / Skincare Brand',
    opt_bt3: 'Specialty Coffee / Tea Brand',
    opt_bt4: 'Wellness / Supplement / Food Brand',
    opt_bt5: 'Other US Importer / CPG',
    lbl_product: 'Target packaging line *',
    opt_p1: 'Custom Laminated Stand-up Pouches',
    opt_p2: 'High-Barrier Films / Rollstock',
    opt_p3: 'Spout Pouches',
    opt_p4: 'Cosmetic & Skincare Packaging',
    opt_p5: 'Multiple Categories / Full Sample Kit',
    lbl_qty: 'Estimated order quantity *',
    opt_q1: 'Sample kit first / Evaluating',
    opt_q2: '5,000–25,000 units',
    opt_q3: '25,000–100,000 units',
    opt_q4: '100,000–500,000 units',
    opt_q5: '500,000+ units / Ongoing distributor program',
    lbl_dest: 'US destination state or port',
    ph_dest: 'e.g., California / LA Port',
    lbl_notes: 'Specifications, dimensions, or sample kit notes',
    ph_notes: 'Share dimensions, film/barrier preference, valve/zipper specs, or shipping address for stock samples...',
    btn_submit: 'Submit inquiry',
    btn_copy_summary: 'Copy summary',
    rfq_feedback: 'Inquiry received. Our team in South Korea will respond within 24 hours.',
    rfq_freight_note: "Stock samples may be provided subject to factory availability and buyer qualification (international courier freight billed to buyer's FedEx/DHL account).",

    footer_loc: 'Gyeonggi-do, Republic of Korea',
    footer_hours: 'US Business Hours Overlap Support',
    footer_disclaimer: 'Listed MOQs, lead times, and certifications (ISO, CGMP, FDA 21 CFR) reflect partner factory capabilities and are subject to final specification review. U.S. duty rates and KORUS FTA eligibility depend on final HS classification and CBP regulations.',
    _copied: 'Copied',
    _sending: 'Sending...',
    _rfq_error: 'Unable to submit right now. Please click "Copy summary" and email jaemin@korpacksupply.com directly.',
  },
  ko: {
    _title: '코팩서플라이 (KorPack Supply) | 화장품 용기·패키징 미국 수출 소싱',
    nav_capabilities: '취급 품목',
    nav_compliance: '수출 운영·FTA',
    nav_workflow: '진행 절차',
    nav_contact: '문의하기',
    nav_cta: '샘플·협력 문의',

    hero_title: '한국 패키징 제조사 직소싱 수출 파트너',
    hero_copy: '미국 브랜드와 패키징 유통사에 한국산 파우치, 배리어 필름, 화장품 용기를 공급합니다. 국내 상차도와 FOB 직수출, 영문 견적 업무를 전담합니다.',
    hero_cta: '샘플·파트너 문의',

    cap_heading: '화장품 용기·연포장재 수출 소싱 품목',
    cap_intro: '미국 바이어의 발주 품목과 수량에 맞는 국내 전문 제조사를 연결합니다. 영문 사양 정리, 샘플 발송, 출하 납기 관리를 한 창구에서 맡습니다.',
    cap_request_cta: '이 품목 문의하기',
    th_line: '취급 품목',
    th_specs: '주요 사양 및 후가공',
    th_moq: '기본 MOQ / 규격',

    comp_heading: '공장은 생산에 집중, 수출 실무는 코팩서플라이가 전담',
    comp_p1: '화성·안산·시흥·평택 등 경기권 산업단지에는 품질이 검증된 패키징 공장이 많지만, 영문 영업과 미국 수출 통관을 전담할 인력을 별도로 두기 어렵습니다.',
    comp_p2: '<span translate="no">KorPack Supply</span>는 미국 바이어 발굴부터 영문 견적, 샘플 발송, 선적 서류까지 직접 처리합니다. 국내 제조사는 기존 방식대로 생산과 납품에만 집중하면 됩니다.',

    m1_val: '45+',
    m1_label: '국내 선별 인증 제조사',
    m2_val: '100%',
    m2_label: '국내 직접 제조 품목',
    m3_val: '영업일 24h',
    m3_label: '1차 소싱 검토 회신',
    m4_val: 'FTA 기본관세 0%',
    m4_label: '한미 FTA 특혜관세·MPF 면제 지원',

    p1_title: '한미 FTA 원산지 서류 지원',
    p1_desc: '수출 건별 한미 FTA 원산지증명서(C/O) 발급을 지원해 미국 수입사의 기본관세(일반 3~5.3% → FTA 0%) 및 물품취급수수료(MPF 0.3464%) 면제 혜택을 적용받도록 돕습니다. (미국 연방 추가관세는 별도 부과)',
    p2_title: '제조사 기준 출하 검수',
    p2_desc: '국내 선별 인증 제조사 생산(<span translate="no">ISO 9001</span>, <span translate="no">ISO 22000</span>, <span translate="no">CGMP</span>). 파트너 제조사의 품질 기준에 따라 출고 전 실링 강도, 누수·낙하, 치수 및 인쇄 색상 검수를 실시하며, 출하 전 사진·영상 확인 절차를 병행합니다.',
    p2_standards: 'ISO 9001 · ISO 22000 · CGMP · KORUS FTA C/O · FDA 21 CFR 적합 원단',
    p3_title: '표준 생산 납기 (FOB Korea)',
    p3_desc: '동판 및 사양 확정 후 표준 생산 납기는 통상 3~4주(<span translate="no">FOB</span> Korea) 소요되며(신규 금형·성수기 별도 협의), 부산·인천항 해상 및 항공 선적을 지원합니다.',
    p4_title: '샘플 대응 및 영문 견적 전담',
    p4_desc: '미국 바이어와의 영문 협의, 칼선(도면) 검수, 초도 <span translate="no">MOQ</span> 협의, 기성·맞춤 샘플 발송, 국내 상차도 및 <span translate="no">FOB</span> 직수출 서류 작성까지 실무 담당자가 직접 처리합니다.',

    wf_heading: '샘플 확인부터 미국 선적까지',
    wf_intro: '미국 바이어와 국내 패키징 제조사 모두 혼선 없이 진행할 수 있는 4단계 수출 절차입니다.',
    s1_title: '사양 확인 및 샘플 발송',
    s1_desc: '품목 규격, 원단 사양, 예상 수량을 확인하고 제조사 기성 샘플로 품질을 사전 점검합니다.',
    s2_title: '1차 검토 회신 및 인쇄 교정',
    s2_desc: '영업일 24시간 내 1차 소싱 검토 및 견적 일정을 회신드리며, 확정 단가 산출 후 디자인 칼선과 인쇄 교정을 진행합니다.',
    s3_title: '생산 및 출하 검수',
    s3_desc: '국내 선별 인증 제조사에서 통상 3~4주(<span translate="no">FOB</span> Korea) 일정으로 생산하고, 출고 전 사진·영상 검수를 확인합니다.',
    s4_title: '국내 상차도·FOB 선적',
    s4_desc: '제조사 여건에 맞춰 국내 상차도 또는 부산·인천항 <span translate="no">FOB</span> 선적을 진행하며 인보이스·패킹리스트·<span translate="no">KORUS FTA</span> C/O를 발급합니다.',

    rfq_heading: '샘플 요청 또는 수출 협력 문의',
    rfq_intro: '미국 바이어의 패키징 견적 요청은 물론, 미국 수출 판로를 검토 중인 국내 제조사의 카탈로그·단가표 공유도 환영합니다.',
    desk_name: '천재민',
    desk_role: '대표 · 수출 총괄 · <span translate="no">KorPack Supply</span>',
    btn_copy_email: '이메일 복사',
    desk_loc_label: '소재지:',
    desk_loc_val: '대한민국 경기도',
    desk_hours_label: '대응 시간:',
    desk_hours_val: '미국 업무시간 병행 대응',
    desk_sla_label: '회신 기준:',
    desk_sla_val: '영업일 24시간 내 1차 회신',

    form_title: '간편 견적 · 협력 문의',
    form_sub: '아래 양식을 제출하시면 <strong translate="no">jaemin@korpacksupply.com</strong>으로 즉시 접수되며 영업일 24시간 내 회신드립니다.',
    lbl_company: '회사명 / 브랜드명 *',
    ph_company: '예: (주)한국패키징',
    lbl_name: '담당자 성함 *',
    ph_name: '예: 홍길동 팀장',
    lbl_email: '업무용 이메일 *',
    ph_email: '예: sales@company.co.kr',
    lbl_btype: '문의 유형',
    opt_bt1: '미국 패키징 유통사 / 브로커',
    opt_bt2: '인디 뷰티 / 스킨케어 브랜드',
    opt_bt3: '스페셜티 커피 / 차 브랜드',
    opt_bt4: '건강기능식품 / 식품 브랜드',
    opt_bt5: '국내 패키징 제조사 (수출 협력 / 카탈로그 공유)',
    lbl_product: '대상 품목 *',
    opt_p1: '스탠드업·맞춤 합지 파우치',
    opt_p2: '고차단 배리어 필름·롤스톡',
    opt_p3: '스파우트 파우치',
    opt_p4: '화장품·스킨케어 용기',
    opt_p5: '복합 품목 / 종합 샘플 키트',
    lbl_qty: '예상 수량 / MOQ *',
    opt_q1: '샘플 먼저 확인 / 단가 검토',
    opt_q2: '5,000~25,000개',
    opt_q3: '25,000~100,000개',
    opt_q4: '100,000~500,000개',
    opt_q5: '500,000개 이상 / 정기 공급',
    lbl_dest: '납품 조건 / 도착지',
    ph_dest: '예: 국내 상차도 / FOB 부산 / 미국 LA항',
    lbl_notes: '규격, 원단 사양 또는 협력 문의 내용',
    ph_notes: '취급 품목 규격, 기본 MOQ, 평균 납기 또는 샘플 수령 주소를 남겨 주세요.',
    btn_submit: '문의 즉시 접수',
    btn_copy_summary: '요약 복사',
    rfq_feedback: 'Inquiry received. Our team in South Korea will respond within 24 hours. (문의가 정상 접수되었습니다. 영업일 24시간 내 회신드리겠습니다.)',
    rfq_freight_note: '사전 협의된 바이어에 한해 제조사 재고 범위 내 기성 샘플 지원이 가능하며, 해외 특송 운임은 바이어 FedEx/DHL 착불 계정 기준입니다.',

    footer_loc: '대한민국 경기도',
    footer_hours: '미국 업무시간 병행 대응',
    footer_disclaimer: '표기된 MOQ, 납기 및 품질 인증(ISO, CGMP, FDA 21 CFR)은 협력 제조사 보유 기준이며 최종 사양 협의에 따라 달라질 수 있습니다. 미국 수입 관세율 및 한미 FTA 적용 여부는 최종 HS코드와 미국 세관(CBP) 기준을 따릅니다.',
    _copied: '복사됨',
    _sending: '전송 중...',
    _rfq_error: '전송 중 오류가 발생했습니다. "요약 복사" 버튼을 눌러 jaemin@korpacksupply.com으로 직접 발송해 주세요.',
  },
};

let currentLang = 'en';
let activeProductIndex = 0;

function setGoogleNoTranslateMeta(enable) {
  let meta = document.querySelector('meta[name="google"][content="notranslate"]');
  if (enable) {
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'google';
      meta.content = 'notranslate';
      document.head.appendChild(meta);
    }
  } else if (meta) {
    meta.remove();
  }
}

function renderProductStage(index, animate = false) {
  activeProductIndex = index;
  const item = PRODUCT_LINES[index];
  const lang = currentLang;

  const imgEl = document.getElementById('capStageImg');
  const titleEl = document.getElementById('capStageTitle');
  const descEl = document.getElementById('capStageDesc');
  const specsEl = document.getElementById('capStageSpecs');
  const moqLabelEl = document.getElementById('capStageMoqLabel');
  const moqValueEl = document.getElementById('capStageMoqValue');
  const ctaEl = document.getElementById('capStageCta');

  if (animate && imgEl) {
    imgEl.classList.add('is-swapping');
    setTimeout(() => {
      imgEl.src = item.image;
      imgEl.alt = item.alt[lang];
      imgEl.classList.remove('is-swapping');
    }, 110);
  } else if (imgEl) {
    imgEl.src = item.image;
    imgEl.alt = item.alt[lang];
  }

  if (titleEl) titleEl.textContent = item.title[lang];
  if (descEl) descEl.textContent = item.desc[lang];
  if (moqLabelEl) moqLabelEl.textContent = item.moqLabel[lang];
  if (moqValueEl) moqValueEl.textContent = item.moqValue[lang];
  if (ctaEl) {
    ctaEl.setAttribute('data-product-select', item.selectValue);
  }
  if (specsEl) {
    specsEl.innerHTML = item.specs[lang].map((s) => `<li>${s}</li>`).join('');
  }

  document.querySelectorAll('.cap-tab').forEach((btn, i) => {
    btn.setAttribute('aria-selected', i === index ? 'true' : 'false');
    btn.textContent = PRODUCT_LINES[i].tab[lang];
  });

  document.querySelectorAll('#capIndexBody tr').forEach((tr, i) => {
    tr.classList.toggle('is-active', i === index);
    const cells = tr.querySelectorAll('td');
    if (cells.length >= 3) {
      cells[0].textContent = PRODUCT_LINES[i].tab[lang];
      cells[1].textContent = PRODUCT_LINES[i].tableSpecs[lang];
      cells[2].textContent = PRODUCT_LINES[i].moqValue[lang];
    }
  });
}

function setLanguage(lang, persist = true) {
  const target = lang === 'ko' ? 'ko' : 'en';
  currentLang = target;
  const dict = I18N[target];

  document.documentElement.lang = target;
  document.title = dict._title;
  setGoogleNoTranslateMeta(target === 'ko');

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
  });

  const btnEn = document.getElementById('langBtnEn');
  const btnKo = document.getElementById('langBtnKo');
  if (btnEn && btnKo) {
    btnEn.classList.toggle('is-active', target === 'en');
    btnEn.setAttribute('aria-pressed', target === 'en' ? 'true' : 'false');
    btnKo.classList.toggle('is-active', target === 'ko');
    btnKo.setAttribute('aria-pressed', target === 'ko' ? 'true' : 'false');
  }

  renderProductStage(activeProductIndex, false);

  if (persist) {
    try {
      localStorage.setItem('korpack_lang', target);
    } catch (e) {}
  }
}

function selectProductAndScroll(productValue) {
  const sel = document.getElementById('product');
  if (sel && productValue) {
    for (const opt of sel.options) {
      if (opt.value === productValue) {
        sel.value = productValue;
        break;
      }
    }
  }
}

function buildRfqPayload() {
  const company = document.getElementById('company').value.trim() || (currentLang === 'ko' ? '(회사명)' : '(Company Name)');
  const contactName = document.getElementById('contactName').value.trim() || (currentLang === 'ko' ? '(담당자명)' : '(Contact Name)');
  const email = document.getElementById('email').value.trim() || (currentLang === 'ko' ? '(이메일)' : '(Work Email)');
  const buyerTypeSel = document.getElementById('buyerType');
  const productSel = document.getElementById('product');
  const qtySel = document.getElementById('quantity');
  const buyerType = buyerTypeSel.options[buyerTypeSel.selectedIndex].text;
  const product = productSel.options[productSel.selectedIndex].text;
  const quantity = qtySel.options[qtySel.selectedIndex].text;
  const destination = document.getElementById('destination').value.trim() || (currentLang === 'ko' ? '협의' : 'USA');
  const notes = document.getElementById('notes').value.trim() || (currentLang === 'ko' ? '상세 상담 및 샘플/자료 회신 요청드립니다.' : 'Please share capability sheet and sample kit options.');

  if (currentLang === 'ko') {
    const subject = `[수출 협력 / 견적 문의] ${product} - ${company}`;
    const body = [
      '안녕하세요, 코팩서플라이 천재민 대표님.',
      '',
      '아래 내용으로 패키징 수출 협력 / 견적 문의드립니다:',
      '',
      `- 회사명/브랜드명: ${company}`,
      `- 담당자 성함: ${contactName}`,
      `- 이메일: ${email}`,
      `- 문의 유형: ${buyerType}`,
      `- 대상 품목: ${product}`,
      `- 예상 수량/MOQ: ${quantity}`,
      `- 납품 조건/도착지: ${destination}`,
      `- 상세 내용: ${notes}`,
      '',
      '확인 후 회신 부탁드립니다.',
    ].join('\n');
    return { subject, body };
  }

  const subject = `[RFQ / Sample Kit] ${product} - ${company}`;
  const body = [
    'Hi Jaemin,',
    '',
    'We would like to request pricing / a sample kit from KorPack Supply:',
    '',
    `- Company: ${company}`,
    `- Contact Name: ${contactName}`,
    `- Work Email: ${email}`,
    `- Business Type: ${buyerType}`,
    `- Target Product: ${product}`,
    `- Estimated Quantity: ${quantity}`,
    `- US Destination: ${destination}`,
    `- Specs / Notes: ${notes}`,
    '',
    'Looking forward to hearing from you.',
  ].join('\n');

  return { subject, body };
}

function copyToClipboard(text, labelEl, originalKey) {
  const copiedText = I18N[currentLang]._copied;
  const reset = () => {
    setTimeout(() => {
      if (labelEl) labelEl.textContent = I18N[currentLang][originalKey];
    }, 2000);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      if (labelEl) labelEl.textContent = copiedText;
      reset();
    }).catch(() => fallbackCopy(text, labelEl, copiedText, reset));
  } else {
    fallbackCopy(text, labelEl, copiedText, reset);
  }
}

function fallbackCopy(text, labelEl, copiedText, reset) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
  if (labelEl) labelEl.textContent = copiedText;
  reset();
}

function copyDirectEmail() {
  copyToClipboard('jaemin@korpacksupply.com', document.getElementById('copyEmailLabel'), 'btn_copy_email');
}

function copyRfqText() {
  const { subject, body } = buildRfqPayload();
  copyToClipboard(
    `To: jaemin@korpacksupply.com\nSubject: ${subject}\n\n${body}`,
    document.getElementById('copyRfqLabel'),
    'btn_copy_summary'
  );
}

async function handleRfqSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const submitBtn = document.getElementById('rfqSubmitBtn');
  const fb = document.getElementById('rfqFeedback');
  const subjectInput = document.getElementById('web3Subject');

  // Honeypot spam check
  if (form.elements.botcheck && form.elements.botcheck.checked) {
    return;
  }

  const { subject } = buildRfqPayload();
  if (subjectInput) {
    subjectInput.value = subject;
  }

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = I18N[currentLang]._sending;
  }
  if (fb) {
    fb.classList.remove('is-visible', 'is-error');
  }

  try {
    const formData = new FormData(form);
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData,
      headers: {
        Accept: 'application/json',
      },
    });
    const data = await res.json();

    if (res.ok && data.success) {
      if (fb) {
        fb.textContent = I18N[currentLang].rfq_feedback;
        fb.classList.remove('is-error');
        fb.classList.add('is-visible');
      }
      form.reset();
    } else {
      throw new Error(data.message || 'Submission failed');
    }
  } catch (err) {
    if (fb) {
      fb.textContent = I18N[currentLang]._rfq_error;
      fb.classList.add('is-error', 'is-visible');
    }
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = I18N[currentLang].btn_submit;
    }
  }
}

function initHeaderScroll() {
  const header = document.getElementById('siteHeader');
  if (!header) return;
  const sync = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  };
  sync();
  window.addEventListener('scroll', sync, { passive: true });
}

function initReveals() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  document.documentElement.classList.add('js-ready');
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
  );
  els.forEach((el) => io.observe(el));
}

function initApp() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Wire capability tabs and quick-scan table rows
  document.querySelectorAll('.cap-tab').forEach((btn, idx) => {
    btn.addEventListener('click', () => renderProductStage(idx, true));
  });
  document.querySelectorAll('#capIndexBody tr').forEach((tr, idx) => {
    tr.addEventListener('click', () => {
      renderProductStage(idx, true);
      document.getElementById('capabilities').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const stageCta = document.getElementById('capStageCta');
  if (stageCta) {
    stageCta.addEventListener('click', () => {
      selectProductAndScroll(stageCta.getAttribute('data-product-select'));
    });
  }

  // Initial language from ?lang= or localStorage (default EN)
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang');
  let saved = null;
  try {
    saved = localStorage.getItem('korpack_lang');
  } catch (e) {}
  const initial = urlLang === 'ko' || urlLang === 'en' ? urlLang : saved === 'ko' ? 'ko' : 'en';
  setLanguage(initial, false);

  initHeaderScroll();
  initReveals();
}

window.setLanguage = setLanguage;
window.copyDirectEmail = copyDirectEmail;
window.copyRfqText = copyRfqText;
window.handleRfqSubmit = handleRfqSubmit;

document.addEventListener('DOMContentLoaded', initApp);
