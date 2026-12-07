(function () {
  var LANGS = [
    { code: "mn", label: "🇲🇳 Монгол" },
    { code: "en", label: "🇺🇸 English" },
    { code: "ko", label: "🇰🇷 한국어" },
    { code: "vi", label: "🇻🇳 Tiếng Việt" },
    { code: "ru", label: "🇷🇺 Русский" },
    { code: "my", label: "🇲🇲 မြန်မာ" },
    { code: "bn", label: "🇧🇩 বাংলা" },
    { code: "uz", label: "🇺🇿 Oʻzbekcha" },
    { code: "ur", label: "🇵🇰 اردو" }
  ];

  var T = {
    mn: {
      badge: "📘 Солонгос улсын хууль дүрэм",
      badgeUrl: "https://www.facebook.com/MonKoreaLaw",
      title: "БНСУ-д оршин сууж буй гадаадын иргэдийн Эрүүл мэндийн даатгал (NHIS)",
      sub: "6 сарын заавал хамрагдах журам, шууд хамрагдах виз (F-5·F-6·D-2·D-4-3·E-9), шимтгэлийн өр ба виз сунгалтын хязгаарлалт, гэр бүл нэгтгэл (세대합가)·пи부양자 ялгаа (2024–2026)",
      tabs: ["1. 10 сек шалгалт · Нөхцөл", "2. Өр төлбөр · Виз сунгалт", "3. Гэр бүл нэгтгэл · Бичиг баримт"],
      diagTitle: "🔍 Та хэзээнээс Эрүүл мэндийн даатгалд хамрагдах вэ?",
      qVisa: "1) Таны оршин суух ангилал (виз) аль нь вэ?",
      vOpts: [
        { id: "gen", label: "Ердийн урт хугацааны виз (F-1·F-2·F-3·D-7·D-8·D-10·E-7·H-2 гэх мэт)" },
        { id: "imm", label: "Ирсэн даруйдаа хамрагдах виз (F-5·F-6·D-2·D-4-3·E-9)" },
        { id: "emp", label: "Байгууллагын даатгал — Ажилтан (직장가입자)" },
        { id: "dep", label: "Ажилтны гэр бүлийн гишүүн буюу хамтран даатгагч (피부양자)" },
        { id: "f4stu", label: "F-4 гадаад дахь солонгос үндэстэн оюутан" }
      ],
      diagRes: {
        gen: { ok: false, t: "⏳ БНСУ-д нэвтэрснээс хойш 6 сар тасралтгүй оршин суусны дараагийн өдрөөс ЗААВАЛ хамрагдана", d: "6 сарын хугацаанд гадаадад зорчсон нийт хугацаа 30 хоногоос хэтрээгүй бол тасралтгүй оршин суусанд тооцно. 1 удаа 30 хоногоос илүү хугацаагаар хил гарсан тохиолдолд буцаж нэвтэрсэн өдрөөс 6 сарыг дахин тооцно. Тусдаа өргөдөл гаргахгүйгээр автоматаар бүртгэгдэж, бүртгэлтэй хаягаар төлбөрийн нэхэмжлэл ирнэ." },
        imm: { ok: true, t: "✅ Гадаадын иргэний үнэмлэх (외국인등록증, ARC) авсан буюу нэвтэрсэн өдрөөс ШУУД хамрагдана", d: "F-5, F-6, D-2, D-4-3, E-9 визтэй иргэд 6 сар хүлээх шаардлагагүй. БНСУ-д нэвтэрсэн, гадаадын иргэний бүртгэл болон оршин суух зөвшөөрөл бүрдсэн өдрөөс эхлэн даатгал үүснэ." },
        emp: { ok: true, t: "🏢 Ажилд орсон өдрөөс байгууллагын даатгал (직장가입자)-д хамрагдана", d: "Ажил олгогч 14 хоногийн дотор мэдүүлэх үүрэгтэй бөгөөд даатгалын шимтгэлийг ажил олгогч, ажилтан тус бүр 50 хувь хувааж төлнө." },
        dep: { ok: false, t: "⚠️ 2024.04.03-наас хойш нэвтэрсэн бол ерөнхийдөө 6 сар оршин суух шаардлагатай (피부양자)", d: "Шинэчилсэн журмаар ажилтны гэр бүлийн гишүүн буюу хамтран даатгагч (피부양자) болохын тулд 6 сар БНСУ-д оршин суусан байх шаардлага тавигдана. Харин эхнэр/нөхөр, 19 нас хүрээгүй хүүхэд болон D-2, D-4-3, E-9, F-5, F-6 визтэй иргэдэд тусгайлан шууд бүртгүүлэх нөхцөл үйлчилнэ. (Жич: Орон нутгийн даатгалын гэр бүл нэгтгэл буюу 세대합가 нь үүнээс тусдаа журам юм.)" },
        f4stu: { ok: true, t: "🎓 Сургуульд элссэн өдрөөс хамрагдаж болно (шимтгэлийн хөнгөлөлттэй)", d: "Суралцаж буй тодорхойлолт (재학증명서)-ыг харьяа Эрүүл мэндийн даатгалын хэлтэст (지사) өгвөл 6 сар хүлээлгүй элссэн өдрөөс бүртгэгдэж, оюутны хөнгөлөлт эдэлнэ." }
      },
      s1Title: "📋 Бүртгэлийн журам ба хэлтэст биечлэн очих тохиолдол",
      s1List: [
        { t: "Автомат бүртгэл (тусдаа өргөдөл гаргахгүй)", b: "6 сар болмогц Үндэсний эрүүл мэндийн даатгалын газраас (NHIS) автоматаар бүртгэж, гадаадын иргэний үнэмлэх дээрх хаягаар даатгалын дэвтэр ба төлбөрийн нэхэмжлэл шуудангаар илгээнэ." },
        { t: "Доорх тохиолдолд заавал харьяа хэлтэст (지사) биечлэн хандана", b: "• Автомат бүртгэл хийгдээгүй (төлбөрийн хуудас·дэвтэр ирээгүй бол)\n• Орон нутгийн даатгуулагч эхнэр/нөхөр, насанд хүрээгүй хүүхэдтэйгээ нэг өрх болон нэгтгэж (세대합가) төлөх бол\n• Гадаадад оршин суугаа солонгос иргэн эсвэл F-4 визтэй оюутан шимтгэлийн хөнгөлөлт авах бол" },
        { t: "Гадаадад 1 сараас дээш хугацаагаар гарвал даатгал дуусгавар болно", b: "1 сараас илүү хугацаагаар хилээс гарсан тохиолдолд гарсан өдрийн маргаашаас даатгал хаагдана. Буцаж ирэхдээ 6 сарын дотор ирж, өмнөх визний хугацаа дуусаагүй бол эзгүй байсан хугацааны шимтгэлийг нөхөж төлснөөр шууд сэргээх боломжтой." }
      ],
      s2Title: "⚠️ Эрүүл мэндийн даатгалын шимтгэл төлөөгүй (체납) үеийн 2 том эрсдэл",
      s2Warn: "Орон нутгийн даатгалын шимтгэлийг дараа сарын төлбөрөөр урьдчилан сар бүрийн 25-ны дотор төлнө. Өр үүссэн тохиолдолд дараах албан ёсны хязгаарлалт үйлчилнэ:",
      s2Cards: [
        { t: "1) Эмнэлгийн даатгалын хөнгөлөлт хязгаарлагдана (보험급여 제한)", b: "Төлбөрийн хугацаа (25-ны өдөр)-ний дараа сарын 1-нээс өрийг бүрэн төлж дуусах хүртэл эмнэлгийн даатгалын үйлчилгээ хязгаарлагдаж, эмчилгээний зардлыг 100 хувь өөрөө хариуцна. Дараа нь өрөө төлсөн ч өмнө нь авсан эмчилгээний зардлыг буцаан нөхөн олгохгүй." },
        { t: "2) Визийн хугацаа сунгахад хязгаарлалт тавигдана (비자연장 제한)", b: "Шимтгэлийн өрийн мэдээлэл БНСУ-ын Цагаачлалын албатай шууд холбогдоно. Өртэй тохиолдолд 3 удаа хүртэлх визийн сунгалтыг 6 сар хүртэлх богино хугацаагаар зөвшөөрөх боловч, 4 дэх удаагаа өр төлөөгүй хэвээр байвал визийн хугацаа сунгахаас ТАТГАЛЗАНА." }
      ],
      s2AutoTitle: "💳 Автомат суутгал болон буцаан олголтын данс бүртгүүлэх",
      s2AutoBody: "• Автомат суутгал (자동이체): Бүртгүүлсэн данс, картаас сар бүр автоматаар татагдана (орон нутгийн даатгал сар бүр 200 воны хөнгөлөлттэй).\n• Буцаан олголтын урьдчилсан данс (환급사전계좌): Илүү төлөлт болон буцаан олголт гармагц таны данс руу шууд шилжинэ.\n• Бүртгүүлэх суваг: nhis.or.kr, The건강보험 апп, утас 1577-1000 (гадаад хэл 7), харьяа хэлтэст биечлэн очих.",
      s3Title: "👨‍👩‍👧‍👦 Гэр бүлийн гишүүдийг нэгтгэн даатгалд хамруулах (세대합가) ба бичиг баримт",
      s3Elig: "• Хамрагдах гишүүд: Хууль ёсны эхнэр/нөхөр болон 19 нас хүрээгүй хүүхэд (만 19세 미만).\n• Нөхцөл: Гадаадын иргэний үнэмлэхэд бүртгэлтэй БНСУ дахь оршин суугаа хаяг (체류지) ижил байх шаардлагатай.\n• Анхаарах: Орон нутгийн даатгалын 세대합가 (өрх нэгтгэх) нь ажилтны даатгалын 피부양자 (хамтран даатгагч)-аас тусдаа зохицуулалт юм.",
      s3StepsTitle: "📄 Монгол Улсаас бүрдүүлэх гэр бүлийн бичиг баримтын 3 алхам",
      s3Steps: [
        "1. Монгол Улсаас холбогдох гэр бүлийн болон иргэний бүртгэлийн баримт бичиг авах.",
        "2. Монгол Улсын Гадаад харилцааны яамаар Апостиль гэрчилгээ хийлгэх.",
        "3. Солонгос хэл рүү орчуулж, орчуулгын баталгаажуулалт хийлгэх (БНСУ дахь нотариат эсвэл эрх бүхий гадаад хэлний орчуулгын захиргааны мэргэжилтэн – 외국어번역행정사)."
      ],
      s3ValidTitle: "⏳ Бичиг баримтын хүчинтэй хугацаа",
      s3ValidBody: "• БНСУ-д олгосон баримт бичиг: олгогдсон өдрөөс хойш 3 сар\n• Монгол Улсад олгосон баримт бичиг: олгогдсон эсвэл ГХЯ·Апостиль баталгаажсан өдрөөс хойш 9 сар\n※ Эцэг эх–хүүхдийн холбоог батлах баримт бичигт хүчинтэй хугацааны хязгаар байхгүй.",
      footerTitle: "다온행정사 (DAON 행정사)",
      footerDesc: "БНСУ-ын виз, цагаачлал болон захиргааны эрх зүйн зөвлөгөө (Эрүүл мэндийн даатгал, 세대합가, 외국어번역행정사 орчуулгын баталгаа)",
      footerPhones: "📞 Солонгос: 010-7501-1345 / 010-8676-3388 · Монгол: 7255-1345 / 7212-0021",
      footerBtn: "Facebook хуудас руу орох →"
    },
    en: {
      badge: "📘 DAON Visa & Immigration Korea",
      badgeUrl: "https://www.facebook.com/profile.php?id=61596826095438",
      title: "National Health Insurance Guide for Foreigners & Overseas Koreans",
      sub: "6-month mandatory rule, immediate visas (F-5·F-6·D-2·E-9), arrears visa limits, and family document apostille rules (Updated 2024–2026)",
      tabs: ["1. 10-Sec Check · Rules", "2. Arrears Risks · Auto-Pay", "3. Family Docs · Apostille"],
      diagTitle: "🔍 Check When You Become Eligible for NHIS",
      qVisa: "1) Select your visa / status:",
      vOpts: [
        { id: "gen", label: "General long-term visa (F-1·F-2·F-3·D-7·D-8·D-10·E-7·H-2, etc.)" },
        { id: "imm", label: "Immediate enrollment visa (F-5·F-6·D-2·D-4-3·E-9)" },
        { id: "emp", label: "Employee subscriber (employed at a Korean workplace)" },
        { id: "dep", label: "Dependent of an employee subscriber (family member)" },
        { id: "f4stu", label: "F-4 Overseas Korean student in Korea" }
      ],
      diagRes: {
        gen: { ok: false, t: "⏳ Mandatory from the day after completing 6 months of stay in Korea", d: "If your total trips abroad during the 6 months do not exceed 30 days, you are treated as staying continuously. If a single trip exceeds 30 days, the 6-month count restarts upon re-entry. NHIS enrolls you automatically and mails the bill to your registered address." },
        imm: { ok: true, t: "✅ Enrolled IMMEDIATELY from entry date (or Alien Registration completion date)", d: "Holders of F-5, F-6, D-2, D-4-3, and E-9 do not wait 6 months. Coverage starts on the date when entry, alien registration, and stay permission are all completed." },
        emp: { ok: true, t: "🏢 Enrolled as Employee Subscriber from your first day of work", d: "Your employer must report within 14 days. Employer and employee each pay 50% of the premium." },
        dep: { ok: false, t: "⚠️ Arrivals from Apr 3, 2024 onward generally need 6 months of residence", d: "Under the revised rule, dependents must reside in Korea for 6+ months unless they are a spouse, minor child under 19, or hold D-2, D-4-3, E-9, F-5, or F-6." },
        f4stu: { ok: true, t: "🎓 Eligible from school admission date (with student reduction)", d: "Submit a Certificate of Enrollment at a local NHIS branch to enroll immediately from admission and receive student premium discounts." }
      },
      s1Title: "📋 Enrollment Process & When You Must Visit an NHIS Branch",
      s1List: [
        { t: "Automatic Local Enrollment", b: "After 6 months, NHIS automatically enrolls you and mails your health insurance card and monthly bill to your registered residential address." },
        { t: "Cases Requiring an In-Person Visit to an NHIS Branch", b: "• You were not automatically enrolled (did not receive a card or bill)\n• You arrived with spouse/minor children and want to combine into one family household (세대합가)\n• You are an overseas Korean or F-4 student applying for student reduction" },
        { t: "Departure Exceeding 1 Month", b: "Leaving Korea for over 1 month terminates local coverage the day after departure. If you return within 6 months with a valid visa, you can apply to reinstate coverage immediately by paying for the period abroad." }
      ],
      s2Title: "⚠️ Two Major Risks of Unpaid Premiums (Arrears)",
      s2Warn: "Monthly premiums are pre-paid by the 25th of each month for the following month. Falling into arrears triggers:",
      s2Cards: [
        { t: "1) Suspension of Insurance Benefits", b: "From the 1st of the month after the missed due date (25th) until full payment, you must pay 100% of medical costs out of pocket. Medical bills incurred while in arrears are NOT reimbursed even after you pay later." },
        { t: "2) Visa Extension Restrictions", b: "NHIS shares arrears records with Korean Immigration. Up to 3 extensions are capped at 6 months or less; on the 4th unpaid extension, your visa extension is DENIED." }
      ],
      s2AutoTitle: "💳 Direct Debit & Refund Account Registration",
      s2AutoBody: "• Direct Debit: Automatic withdrawal on the due date (200 KRW/month discount for local subscribers).\n• Refund Account: Any overpayments are refunded straight to your bank account.\n• How to apply: nhis.or.kr, The건강보험 app, call 1577-1000 (Ext. 7), or visit an NHIS branch.",
      s3Title: "👨‍👩‍👧‍👦 Family Household Combination & Document Rules",
      s3Elig: "• Eligible family: Legal spouse and minor children (under age 19).\n• Address requirement: Must share the exact same registered address in Korea.\n• Note: Local household combination (세대합가) is legally separate from employee dependent status (피부양자).",
      s3StepsTitle: "📄 3-Step Rule for Overseas Family Documents",
      s3Steps: [
        "Step 1 · Issue: Obtain official government documents proving family relationship, marriage, or divorce (with at least 2 identifiers: name, DOB, photo, national ID).",
        "Step 2 · Certify: Obtain Foreign Ministry certification, Apostille, or confirmation from the country's Embassy in Korea.",
        "Step 3 · Korean Translation & Notarization: Get a Korean translation notarized in Korea or certified by a Licensed Translation Administrative Scrivener (외국어번역행정사). If translated/notarized abroad, the translation must also carry Apostille/MOFA certification."
      ],
      s3ValidTitle: "⏳ Document Validity Period",
      s3ValidBody: "• Documents issued in Korea: 3 months from issue date\n• Documents issued overseas: 9 months from issue date or MOFA/Apostille certification date\n※ Parent-child relationship documents have no expiration limit.",
      footerTitle: "DAON Visa & Immigration Korea · 다온행정사",
      footerDesc: "Need help with NHIS family combination, translation certification, or visa extension with arrears? Contact us:",
      footerPhones: "📞 010-7501-1345 / 010-8676-3388 · 7255-1345 / 7212-0021",
      footerBtn: "Visit Facebook Page →"
    },
    ko: {
      badge: "📘 다온행정사 · DAON Visa & Immigration",
      badgeUrl: "https://www.facebook.com/profile.php?id=61596826095438",
      title: "외국인·재외국민 건강보험 적용안내",
      sub: "6개월 당연가입, 입국 즉시 대상(F-5·F-6·D-2·E-9), 체납 시 비자연장 제한 및 가족서류 아포스티유 기준 (2024–2026 최신 반영)",
      tabs: ["1. 10초 진단 · 가입조건", "2. 체납 불이익 · 자동이체", "3. 가족합가 · 서류기준"],
      diagTitle: "🔍 내 체류자격으로 언제 건강보험에 가입되나요?",
      qVisa: "1) 본인의 현재 체류자격(비자)을 선택하세요:",
      vOpts: [
        { id: "gen", label: "일반 장기체류 비자 (F-1·F-2·F-3·D-7·D-8·D-10·E-7·H-2 등)" },
        { id: "imm", label: "입국 즉시 가입 대상 (F-5 영주 · F-6 결혼이민 · D-2 유학 · D-4-3 초중고 · E-9 비전문취업)" },
        { id: "emp", label: "직장가입자 (한국 사업장에 고용되어 4대보험 가입)" },
        { id: "dep", label: "피부양자 (직장가입자의 가족으로 등재)" },
        { id: "f4stu", label: "F-4(재외동포) 또는 재외국민 유학생" }
      ],
      diagRes: {
        gen: { ok: false, t: "⏳ 한국 입국 후 6개월이 되는 날의 다음 날부터 당연가입됩니다", d: "6개월 동안 출국일 합산이 30일 이하이면 계속 체류로 간주하며, 1회 30일 초과 출국 시 재입국일부터 6개월을 다시 계산합니다. 별도 신청 없이 공단에서 자동 가입 후 거소지로 고지서를 발송합니다." },
        imm: { ok: true, t: "✅ 6개월 대기 없이 입국일(외국인등록 완료일)부터 즉시 가입됩니다", d: "F-5, F-6, D-2, D-4-3, E-9 체류자격은 입국·외국인등록·체류허가가 모두 충족된 날부터 바로 건강보험 자격이 부여됩니다." },
        emp: { ok: true, t: "🏢 취업일(근로개시일)부터 직장가입자로 가입됩니다", d: "사업주가 14일 이내에 공단에 신고해야 하며, 보험료는 사용자와 근로자가 50%씩 부담합니다." },
        dep: { ok: false, t: "⚠️ 2024.4.3. 이후 입국자는 원칙적으로 국내 6개월 거주 후 피부양자 등록 가능", d: "단, 직장가입자의 배우자와 19세 미만 미성년 자녀, 또는 D-2·D-4-3·E-9·F-5·F-6 비자 소지자는 6개월 대기 없이 입국 즉시 피부양자 등재가 가능합니다." },
        f4stu: { ok: true, t: "🎓 재학증명서 제출 시 입학일부터 가입 및 유학생 경감 적용", d: "가까운 건보공단 지사에 재학증명서를 제출하면 6개월을 기다리지 않고 입학일 기준으로 취득하며 보험료 경감을 받을 수 있습니다." }
      },
      s1Title: "📋 가입 절차 및 지사 방문 신고가 꼭 필요한 경우",
      s1List: [
        { t: "원칙: 별도 신고 없이 자동 가입", b: "6개월 이상 체류 시 공단에서 일괄 가입 처리 후 등록된 거소지로 건강보험증과 납부 고지서를 우편 발송합니다." },
        { t: "아래 3가지 경우에는 반드시 공단 지사(외국인 민원센터) 방문 신고", b: "• 자동 가입이 되지 않아 건강보험증·고지서를 받지 못한 경우\n• 배우자·미성년 자녀 동반 입국으로 세대합가(가족 단위 납부)를 원하는 경우\n• 재외국민 또는 F-4 유학생으로서 보험료 경감을 받으려는 경우" },
        { t: "1개월 초과 출국 시 자격 상실 및 재가입 특례", b: "1개월을 초과하여 출국하면 출국일 다음 날 자격이 상실됩니다. 기존 비자 기간 내 6개월 이내에 재입국하면 지사 신청 및 국외체류기간 보험료 납부 후 입국일자로 즉시 재취득할 수 있습니다." }
      ],
      s2Title: "⚠️ 보험료 체납 시 2가지 핵심 불이익",
      s2Warn: "외국인 지역가입자는 다음 달 보험료를 매월 25일까지 미리 내야(선납) 합니다. 체납 시 아래 제재가 적용됩니다:",
      s2Cards: [
        { t: "1) 건강보험 혜택 제한 (급여 제한)", b: "납부마감일(25일) 다음 달 1일부터 완납할 때까지 병·의원 이용 시 건강보험 적용이 정지되어 진료비 100%를 본인이 부담해야 합니다. 나중에 완납해도 체납 기간 중 낸 진료비는 환급되지 않습니다." },
        { t: "2) 비자연장 등 체류허가 제한", b: "법무부 출입국·외국인관서와 체납 정보가 연계됩니다. 체납 시 3회까지는 6개월 이내 단기 연장만 허용되며, 4회째 미납 시 체류기간 연장이 불허됩니다." }
      ],
      s2AutoTitle: "💳 자동이체 · 환급 사전계좌 신청 안내",
      s2AutoBody: "• 자동이체: 지정 계좌·카드로 매월 자동 출금(지역가입자 월 200원 감액 혜택).\n• 환급사전계좌: 과오납 등 환급금 발생 시 등록 계좌로 즉시 입금.\n• 신청 방법: 공단 홈페이지(nhis.or.kr), The건강보험 앱, 고객센터 1577-1000(외국어 7번), 지사 방문.",
      s3Title: "👨‍👩‍👧‍👦 가족 인정(세대합가) 및 서류제출 기준",
      s3Elig: "• 동일세대 인정 범위: 법률상 배우자 및 만 19세 미만 미성년 자녀.\n• 거주지 요건: 국내 체류지(거소지)가 세대주와 동일해야 합니다.\n• 유의사항: 지역가입자의 세대합가와 직장가입자의 피부양자는 별개의 제도입니다.",
      s3StepsTitle: "📄 해외 가족관계서류 3단계 준비 절차",
      s3Steps: [
        "1단계 · 서류 발급: 본국 정부기관에서 가족관계·혼인·이혼 사실을 증명하는 서류 발급 (성명·생년월일·사진·신분번호 등 인적사항 2개 이상 기재).",
        "2단계 · 외교부/아포스티유 인증: 발행국 외교부 확인, 아포스티유(Apostille) 인증 또는 주한 본국 대사관 확인.",
        "3단계 · 한글 번역공증: 한국 내 공증인 번역공증 또는 외국어번역행정사의 번역확인증명서 첨부. (본국에서 번역공증을 받은 경우 번역본에도 외교부/아포스티유 확인 필수)"
      ],
      s3ValidTitle: "⏳ 서류 유효기간",
      s3ValidBody: "• 국내 발급 서류: 발급일로부터 3개월 이내\n• 국외 발급 서류: 발급일 또는 외교부·아포스티유 확인일로부터 9개월 이내\n※ 부모-자녀 관계 확인 서류는 유효기간 제한이 없습니다.",
      footerTitle: "다온행정사 (DAON 행정사)",
      footerDesc: "건강보험 세대합가, 외국어번역행정사 번역확인증명서, 체납 비자연장 상담은 아래로 문의하세요.",
      footerPhones: "📞 010-7501-1345 / 010-8676-3388 · 7255-1345 / 7212-0021",
      footerBtn: "페이스북 페이지 바로가기 →"
    },
    vi: {
      badge: "📘 DAON Visa & Immigration Korea",
      badgeUrl: "https://www.facebook.com/profile.php?id=61596826095438",
      title: "Hướng dẫn Bảo hiểm Y tế Quốc dân Hàn Quốc cho người nước ngoài",
      sub: "Quy định 6 tháng, visa tham gia ngay (F-5·F-6·D-2·E-9), hạn chế gia hạn visa khi nợ phí & hồ sơ gia đình (Cập nhật 2024–2026)",
      tabs: ["1. Kiểm tra 10s · Điều kiện", "2. Nợ phí & Gia hạn visa", "3. Gộp hộ gia đình · Hồ sơ"],
      diagTitle: "🔍 Kiểm tra thời điểm tham gia Bảo hiểm Y tế (NHIS)",
      qVisa: "1) Chọn loại visa / tư cách lưu trú của bạn:",
      vOpts: [
        { id: "gen", label: "Visa dài hạn thông thường (F-1·F-2·F-3·D-7·D-8·D-10·E-7·H-2...)" },
        { id: "imm", label: "Visa tham gia ngay (F-5·F-6·D-2·D-4-3·E-9)" },
        { id: "emp", label: "Tham gia theo công ty (직장가입자)" },
        { id: "dep", label: "Người phụ thuộc theo người lao động (피부양자)" },
        { id: "f4stu", label: "Du học sinh F-4 / Kiều bào" }
      ],
      diagRes: {
        gen: { ok: false, t: "⏳ Bắt buộc tham gia từ ngày kế tiếp sau khi đủ 6 tháng lưu trú", d: "Nếu tổng thời gian xuất cảnh trong 6 tháng không quá 30 ngày thì vẫn tính liên tục. Nếu xuất cảnh 1 lần quá 30 ngày sẽ tính lại 6 tháng từ ngày nhập cảnh lại." },
        imm: { ok: true, t: "✅ Tham gia NGAY từ ngày nhập cảnh (hoặc ngày hoàn tất thẻ cư trú)", d: "Visa F-5, F-6, D-2, D-4-3, E-9 không cần chờ 6 tháng." },
        emp: { ok: true, t: "🏢 Tham gia theo công ty từ ngày bắt đầu làm việc", d: "Công ty khai báo trong vòng 14 ngày và đóng 50% phí bảo hiểm cùng người lao động." },
        dep: { ok: false, t: "⚠️ Nhập cảnh từ 03/04/2024 cần cư trú đủ 6 tháng (trừ vợ/chồng, con <19 tuổi)", d: "Vợ/chồng, con dưới 19 tuổi hoặc người có visa D-2, D-4-3, E-9, F-5, F-6 được đăng ký ngay." },
        f4stu: { ok: true, t: "🎓 Nộp giấy xác nhận nhập học để tham gia ngay và được giảm phí", d: "Nộp giấy xác nhận đang theo học tại chi nhánh NHIS gần nhất." }
      },
      s1Title: "📋 Thủ tục đăng ký & Trường hợp cần đến chi nhánh NHIS",
      s1List: [
        { t: "Đăng ký tự động", b: "Sau 6 tháng, NHIS tự động đăng ký và gửi thẻ bảo hiểm + giấy báo đóng tiền về địa chỉ cư trú." },
        { t: "Bắt buộc đến chi nhánh NHIS khi", b: "• Chưa được tự động đăng ký\n• Nhập cảnh cùng vợ/chồng, con nhỏ muốn gộp hộ gia đình (세대합가)\n• Du học sinh F-4 / kiều bào xin giảm phí" },
        { t: "Xuất cảnh quá 1 tháng", b: "Tư cách bảo hiểm mất hiệu lực từ ngày hôm sau khi xuất cảnh quá 1 tháng." }
      ],
      s2Title: "⚠️ 2 Hậu quả nghiêm trọng khi nợ phí bảo hiểm",
      s2Warn: "Phí đóng trước vào ngày 25 hàng tháng cho tháng tiếp theo. Nếu nợ phí:",
      s2Cards: [
        { t: "1) Ngừng quyền lợi khám chữa bệnh", b: "Từ ngày 1 tháng sau ngày đến hạn (25) đến khi đóng đủ, phải tự trả 100% viện phí và không được hoàn lại dù sau này đóng đủ." },
        { t: "2) Hạn chế gia hạn visa", b: "Nợ phí 3 lần đầu chỉ được gia hạn ngắn (≤6 tháng). Đến lần thứ 4 còn nợ sẽ BỊ TỪ CHỐI gia hạn visa." }
      ],
      s2AutoTitle: "💳 Đăng ký trừ tiền tự động & Tài khoản hoàn tiền",
      s2AutoBody: "• Trừ tự động giảm 200 KRW/tháng.\n• Tài khoản hoàn tiền giúp nhận tiền thừa ngay lập tức.\n• Đăng ký qua nhis.or.kr, app The건강보험, 1577-1000 (phím 7) hoặc tại chi nhánh.",
      s3Title: "👨‍👩‍👧‍👦 Gộp hộ gia đình & Quy định giấy tờ",
      s3Elig: "• Đối tượng: Vợ/chồng và con dưới 19 tuổi có cùng địa chỉ cư trú tại Hàn Quốc.\n• Lưu ý: Gộp hộ gia đình bảo hiểm khu vực (세대합가) là quy định riêng, khác với người phụ thuộc của người lao động (피부양자).",
      s3StepsTitle: "📄 3 bước chuẩn bị giấy tờ gia đình nước ngoài",
      s3Steps: [
        "Bước 1 · Cấp giấy tờ: Giấy khai sinh/kết hôn/quan hệ gia đình do cơ quan có thẩm quyền cấp.",
        "Bước 2 · Hợp pháp hóa: Xác nhận Bộ Ngoại giao / Apostille / Đại sứ quán tại Hàn Quốc.",
        "Bước 3 · Dịch công chứng tiếng Hàn: Tại văn phòng công chứng hoặc hành chính sư dịch thuật (외국어번역행정사) tại Hàn Quốc."
      ],
      s3ValidTitle: "⏳ Thời hạn hiệu lực giấy tờ",
      s3ValidBody: "• Giấy tờ cấp tại Hàn Quốc: 3 tháng\n• Giấy tờ cấp ở nước ngoài: 9 tháng kể từ ngày cấp hoặc ngày xác nhận Ngoại giao/Apostille\n※ Giấy tờ chứng minh quan hệ cha mẹ - con cái không giới hạn thời hạn.",
      footerTitle: "다온행정사 · DAON Visa & Immigration Korea",
      footerDesc: "Tư vấn gộp hộ bảo hiểm, dịch thuật công chứng hành chính sư & gia hạn visa:",
      footerPhones: "📞 010-7501-1345 / 010-8676-3388 · 7255-1345 / 7212-0021",
      footerBtn: "Truy cập trang Facebook →"
    },
    ru: {
      badge: "📘 DAON Visa & Immigration Korea",
      badgeUrl: "https://www.facebook.com/profile.php?id=61596826095438",
      title: "Медицинское страхование в Корее (NHIS) для иностранцев",
      sub: "Правило 6 месяцев, визы без ожидания (F-5·F-6·D-2·E-9), ограничения визы при долгах и документы семьи (2024–2026)",
      tabs: ["1. Проверка 10 сек · Условия", "2. Долги и виза · Автоплатёж", "3. Семья и документы"],
      diagTitle: "🔍 Когда вы подключаетесь к государственному медстрахованию?",
      qVisa: "1) Выберите ваш тип визы / статус:",
      vOpts: [
        { id: "gen", label: "Обычная долгосрочная виза (F-1·F-2·F-3·D-7·D-8·D-10·E-7·H-2 и др.)" },
        { id: "imm", label: "Виза без ожидания 6 мес. (F-5·F-6·D-2·D-4-3·E-9)" },
        { id: "emp", label: "Работа по найму (직장가입자)" },
        { id: "dep", label: "Иждивенец работника (피부양자)" },
        { id: "f4stu", label: "Студент с визой F-4" }
      ],
      diagRes: {
        gen: { ok: false, t: "⏳ Обязательно на следующий день после 6 месяцев пребывания в Корее", d: "Выезды суммарно до 30 дней за 6 месяцев не прерывают срок. Выезд более чем на 30 дней за раз обнуляет отсчёт. Регистрация автоматическая." },
        imm: { ok: true, t: "✅ Подключение СРАЗУ с даты въезда (или получения ID-карты)", d: "Для F-5, F-6, D-2, D-4-3, E-9 ждать 6 месяцев не нужно." },
        emp: { ok: true, t: "🏢 С первого дня работы через работодателя", d: "Работодатель подаёт данные за 14 дней; взнос делится 50/50." },
        dep: { ok: false, t: "⚠️ Въехавшим с 03.04.2024 нужно 6 мес. проживания (кроме супруга и детей <19)", d: "Супруги, дети до 19 лет и держатели виз D-2, D-4-3, E-9, F-5, F-6 регистрируются сразу." },
        f4stu: { ok: true, t: "🎓 С даты зачисления при подаче справки из вуза", d: "Обратитесь в отделение NHIS со справкой об обучении для льготного тарифа." }
      },
      s1Title: "📋 Порядок оформления и когда нужно прийти в офис NHIS",
      s1List: [
        { t: "Автоматическая регистрация", b: "Через 6 месяцев NHIS автоматически регистрирует вас и отправляет квитанцию по адресу регистрации." },
        { t: "Обязательно посетите отделение NHIS, если", b: "• Не пришло уведомление о регистрации\n• Нужно объединить супруга/детей в одну семью (세대합가)\n• Вы студент F-4 и оформляете льготу" },
        { t: "Выезд более чем на 1 месяц", b: "Страховка аннулируется со следующего дня после выезда свыше 1 месяца." }
      ],
      s2Title: "⚠️ Последствия задолженности по взносам",
      s2Warn: "Взносы оплачиваются авансом до 25-го числа каждого месяца:",
      s2Cards: [
        { t: "1) Ограничение медобслуживания", b: "С 1-го числа следующего месяца до полного погашения долга вы оплачиваете 100% лечения сами. Расходы за период долга не возмещаются." },
        { t: "2) Ограничение продления визы", b: "Данные передаются в Иммиграцию. До 3 раз продление ограничивают сроком ≤6 мес., на 4-й раз в продлении визы ОТКАЗЫВАЮТ." }
      ],
      s2AutoTitle: "💳 Автосписание и счёт для возврата",
      s2AutoBody: "• Автоплатёж даёт скидку 200 вон/мес.\n• Заявление: nhis.or.kr, приложение The건강보험, тел. 1577-1000 (доб. 7) или офис NHIS.",
      s3Title: "👨‍👩‍👧‍👦 Объединение семьи и требования к документам",
      s3Elig: "• Кто входит: законный супруг(а) и несовершеннолетние дети (до 19 лет) по одному адресу в Корее.\n• Примечание: объединение семьи по месту жительства (세대합가) — отдельная процедура от иждивенца работника (피부양자).",
      s3StepsTitle: "📄 3 шага оформления зарубежных документов",
      s3Steps: [
        "Шаг 1 · Получение: свидетельство о браке/рождении с указанием не менее 2 личных данных.",
        "Шаг 2 · Заверение: МИД страны выдачи, Апостиль или консульство в Корее.",
        "Шаг 3 · Перевод на корейский и нотариат: в Корее у нотариуса или лицензированного переводчика-администратора (외국어번역행정사)."
      ],
      s3ValidTitle: "⏳ Срок действия документов",
      s3ValidBody: "• Выданные в Корее: 3 месяца\n• Выданные за рубежом: 9 месяцев с даты выдачи или Апостиля/МИД\n※ Документы о родстве «родитель–ребёнок» бессрочны.",
      footerTitle: "다온행정사 · DAON Visa & Immigration Korea",
      footerDesc: "Консультации по NHIS, объединению семьи, нотариальному переводу и продлению виз:",
      footerPhones: "📞 010-7501-1345 / 010-8676-3388 · 7255-1345 / 7212-0021",
      footerBtn: "Перейти на страницу Facebook →"
    },
    my: {
      badge: "📘 DAON Visa & Immigration Korea",
      badgeUrl: "https://www.facebook.com/profile.php?id=61596826095438",
      title: "နိုင်ငံခြားသား ကိုရီးယား ကျန်းမာရေးအာမခံ (NHIS) လမ်းညွှန်",
      sub: "၆ လ နေထိုင်မှု စည်းမျဉ်း၊ ချက်ချင်းပါဝင်နိုင်သော ဗီဇာ (F-5·F-6·D-2·E-9)၊ ကြွေးကျန် ဗီဇာကန့်သတ်ချက်နှင့် မိသားစုစာရွက်စာတမ်း (2024–2026)",
      tabs: ["1. ၁၀ စက္ကန့် စစ်ဆေး", "2. ကြွေးကျန်နှင့် ဗီဇာ", "3. မိသားစု စာရွက်စာတမ်း"],
      diagTitle: "🔍 အာမခံတွင် မည်သည့်အချိန်မှ စတင်ပါဝင်မည်နည်း?",
      qVisa: "1) သင်၏ ဗီဇာအမျိုးအစားကို ရွေးချယ်ပါ:",
      vOpts: [
        { id: "gen", label: "သာမန် ရေရှည်ဗီဇာ (F-1·F-2·F-3·D-7·D-8·D-10·E-7·H-2 စသည်)" },
        { id: "imm", label: "ချက်ချင်းပါဝင်ခွင့်ရ ဗီဇာ (F-5·F-6·D-2·D-4-3·E-9)" },
        { id: "emp", label: "ကုမ္ပဏီဝန်ထမ်း အာမခံ (직장가입자)" },
        { id: "dep", label: "ဝန်ထမ်း၏ မိသားစုဝင် (피부양자)" },
        { id: "f4stu", label: "F-4 ကျောင်းသား" }
      ],
      diagRes: {
        gen: { ok: false, t: "⏳ ကိုရီးယားတွင် ၆ လ ပြည့်ပြီး နောက်တစ်နေ့မှ စတင်၍ မဖြစ်မနေ ပါဝင်ရမည်", d: "၆ လအတွင်း ပြည်ပထွက်ခွာရက် စုစုပေါင်း ရက် ၃၀ ထက် မကျော်ပါက ဆက်တိုက်နေထိုင်သည်ဟု မှတ်ယူသည်။" },
        imm: { ok: true, t: "✅ ဝင်ရောက်သည့်နေ့ (သို့မဟုတ် ARC ရရှိသည့်နေ့) မှ ချက်ချင်းပါဝင်ခွင့်ရှိသည်", d: "F-5, F-6, D-2, D-4-3, E-9 ဗီဇာများသည် ၆ လ စောင့်ရန် မလိုပါ။" },
        emp: { ok: true, t: "🏢 အလုပ်စဝင်သည့်နေ့မှ ကုမ္ပဏီအာမခံ စတင်သည်", d: "အလုပ်ရှင်မှ ၁၄ ရက်အတွင်း တင်သွင်းရမည်။" },
        dep: { ok: false, t: "⚠️ 2024.4.3 နောက်ပိုင်း ဝင်ရောက်သူများသည် ၆ လ နေထိုင်ပြီးမှ မှီခိုသူ စာရင်းသွင်းနိုင်သည်", d: "အိမ်ထောင်ဖက်၊ အသက် ၁၉ နှစ်အောက် ကလေးနှင့် D-2, D-4-3, E-9, F-5, F-6 ဗီဇာများ ချက်ချင်း ရနိုင်သည်။" },
        f4stu: { ok: true, t: "🎓 ကျောင်းတက်ရောက်ကြောင်း ထောက်ခံစာဖြင့် ချက်ချင်း ပါဝင်နိုင်သည်", d: "နီးစပ်ရာ NHIS ရုံးခွဲတွင် တင်သွင်းပါ။" }
      },
      s1Title: "📋 စာရင်းသွင်းခြင်းနှင့် ရုံးခွဲသို့ ကိုယ်တိုင်သွားရမည့် အခြေအနေ",
      s1List: [
        { t: "အလိုအလျောက် စာရင်းသွင်းခြင်း", b: "၆ လ ပြည့်လျှင် NHIS မှ အလိုအလျောက် စာရင်းသွင်းပြီး နေရပ်လိပ်စာသို့ ငွေတောင်းခံလွှာ ပို့ပေးမည်။" },
        { t: "ရုံးခွဲသို့ သွားရန် လိုအပ်သည့် အခြေအနေ", b: "• အလိုအလျောက် စာရင်းမဝင်သေးပါက\n• မိသားစု စုပေါင်းပေးသွင်းလိုပါက (세대합가)\n• F-4 ကျောင်းသား လျှော့ဈေး လျှောက်ထားလိုပါက" }
      ],
      s2Title: "⚠️ အာမခံကြေး မပေးသွင်းဘဲ ပျက်ကွက်ပါက ဖြစ်ပေါ်မည့် ဆိုးကျိုး ၂ ခု",
      s2Warn: "လစဉ် ၂၅ ရက်နေ့ မတိုင်မီ ကြိုတင်ပေးသွင်းရမည်။ ပျက်ကွက်ပါက:",
      s2Cards: [
        { t: "1) ဆေးကုသခွင့် ကန့်သတ်ခံရခြင်း", b: "နောက်လ ၁ ရက်နေ့မှစ၍ ဆေးရုံစရိတ် ၁၀၀% ကိုယ်တိုင်ပေးဆောင်ရမည်။" },
        { t: "2) ဗီဇာသက်တမ်းတိုး ကန့်သတ်ခံရခြင်း", b: "၃ ကြိမ်အထိ ၆ လသာ တိုးပေးမည်ဖြစ်ပြီး ၄ ကြိမ်မြောက်တွင် ဗီဇာသက်တမ်းတိုး ငြင်းပယ်ခံရမည်။" }
      ],
      s2AutoTitle: "💳 အလိုအလျောက် ငွေဖြတ်စနစ် (Direct Debit)",
      s2AutoBody: "• လစဉ် ၂၀၀ ဝမ် လျှော့ဈေး ရရှိမည်။ nhis.or.kr, The건강보험 app သို့မဟုတ် 1577-1000 (Ext. 7) မှ လျှောက်ထားနိုင်သည်။",
      s3Title: "👨‍👩‍👧‍👦 မိသားစု စာရွက်စာတမ်း စည်းမျဉ်း",
      s3Elig: "• အိမ်ထောင်ဖက်နှင့် အသက် ၁၉ နှစ်အောက် ကလေးများ (ကိုရီးယားလိပ်စာ တူညီရမည်)။\n• မှတ်ချက်: ဒေသခံအာမခံ မိသားစုပေါင်းစည်းခြင်း (세대합가) သည် ဝန်ထမ်းမှီခိုသူ (피부양자) စည်းမျဉ်းနှင့် မတူညီဘဲ သီးခြားစီဖြစ်သည်။",
      s3StepsTitle: "📄 ပြည်ပစာရွက်စာတမ်း အဆင့် ၃ ဆင့်",
      s3Steps: [
        "အဆင့် ၁ · မိခင်နိုင်ငံမှ မိသားစုစာရင်း/လက်ထပ်စာချုပ် ထုတ်ယူခြင်း",
        "အဆင့် ၂ · နိုင်ငံခြားရေးဝန်ကြီးဌာန / Apostille / သံရုံး အတည်ပြုချက်",
        "အဆင့် ၃ · ကိုရီးယားဘာသာ ပြန်ဆို နိုတြီ (သို့မဟုတ် 외국어번역행정사) အတည်ပြုချက်"
      ],
      s3ValidTitle: "⏳ စာရွက်စာတမ်း သက်တမ်း",
      s3ValidBody: "• ကိုရီးယားထုတ် စာရွက်: ၃ လ\n• ပြည်ပထုတ် စာရွက်: ၉ လ\n※ မိဘ-သားသမီး ဆက်နွယ်မှု စာရွက်စာတမ်း သက်တမ်းကန့်သတ်ချက် မရှိပါ။",
      footerTitle: "다온행정사 · DAON Visa & Immigration Korea",
      footerDesc: "ကျန်းမာရေးအာမခံ၊ မိသားစုပေါင်းစည်းခြင်းနှင့် ဗီဇာသက်တမ်းတိုး ဆွေးနွေးရန်:",
      footerPhones: "📞 010-7501-1345 / 010-8676-3388 · 7255-1345 / 7212-0021",
      footerBtn: "Facebook စာမျက်နှာသို့ →"
    },
    bn: {
      badge: "📘 DAON Visa & Immigration Korea",
      badgeUrl: "https://www.facebook.com/profile.php?id=61596826095438",
      title: "বিদেশীদের জন্য কোরিয়া জাতীয় স্বাস্থ্য বীমা (NHIS) গাইড",
      sub: "৬ মাসের নিয়ম, তাৎক্ষণিক ভিসা (F-5·F-6·D-2·E-9), বকেয়ায় ভিসা সীমা এবং পারিবারিক কাগজপত্রের নিয়ম (২০২৪–২০২৬)",
      tabs: ["1. ১০ সেকেন্ড যাচাই", "2. বকেয়া ও ভিসা", "3. পরিবার ও কাগজপত্র"],
      diagTitle: "🔍 আপনি কখন স্বাস্থ্য বীমায় অন্তর্ভুক্ত হবেন?",
      qVisa: "1) আপনার ভিসার ধরন নির্বাচন করুন:",
      vOpts: [
        { id: "gen", label: "সাধারণ দীর্ঘমেয়াদী ভিসা (F-1·F-2·F-3·D-7·D-8·D-10·E-7·H-2 ইত্যাদি)" },
        { id: "imm", label: "তাৎক্ষণিক ভিসা (F-5·F-6·D-2·D-4-3·E-9)" },
        { id: "emp", label: "চাকরিজীবী বীমা (직장가입자)" },
        { id: "dep", label: "পরিবারের নির্ভরশীল সদস্য (피부양자)" },
        { id: "f4stu", label: "F-4 শিক্ষার্থী" }
      ],
      diagRes: {
        gen: { ok: false, t: "⏳ কোরিয়ায় ৬ মাস থাকার পরের দিন থেকে বাধ্যতামূলকভাবে যুক্ত হবেন", d: "৬ মাসে মোট বিদেশ ভ্রমণ ৩০ দিনের কম হলে ধারাবাহিক থাকা হিসেবে গণ্য হয়।" },
        imm: { ok: true, t: "✅ প্রবেশের তারিখ (বা ARC পাওয়ার দিন) থেকেই তাৎক্ষণিক অন্তর্ভুক্তি", d: "F-5, F-6, D-2, D-4-3, E-9 ভিসার জন্য ৬ মাস অপেক্ষা করতে হয় না।" },
        emp: { ok: true, t: "🏢 চাকরিতে যোগদানের দিন থেকেই প্রযোজ্য", d: "নিয়োগকর্তা ১৪ দিনের মধ্যে নিবন্ধন করবেন।" },
        dep: { ok: false, t: "⚠️ ৩ এপ্রিল ২০২৪-এর পর আগতদের ৬ মাস বসবাস করতে হবে (স্বামী/স্ত্রী ও ১৯ বছরের কম সন্তান ছাড়া)", d: "স্বামী/স্ত্রী, অপ্রাপ্তবয়স্ক সন্তান বা D-2/D-4-3/E-9/F-5/F-6 হলে তাৎক্ষণিক হবে।" },
        f4stu: { ok: true, t: "🎓 ভর্তির সনদ জমা দিলে ভর্তির দিন থেকেই প্রযোজ্য", d: "নিকটস্থ NHIS অফিসে জমা দিন।" }
      },
      s1Title: "📋 নিবন্ধন পদ্ধতি এবং অফিসে যাওয়ার নিয়ম",
      s1List: [
        { t: "স্বয়ংক্রিয় নিবন্ধন", b: "৬ মাস পূর্ণ হলে NHIS স্বয়ংক্রিয়ভাবে নিবন্ধন করে ঠিকানায় বিল পাঠাবে।" },
        { t: "কখন NHIS অফিসে যেতে হবে", b: "• স্বয়ংক্রিয় নিবন্ধন না হলে\n• পরিবার একত্রিত করতে চাইলে (세대합가)\n• F-4 শিক্ষার্থী ছাড় নিতে চাইলে" }
      ],
      s2Title: "⚠️ প্রিমিয়াম বকেয়া থাকলে ২টি বড় ঝুঁকি",
      s2Warn: "প্রতি মাসের ২৫ তারিখের মধ্যে অগ্রিম পরিশোধ করতে হয়:",
      s2Cards: [
        { t: "1) চিকিৎসা সুবিধা বন্ধ", b: "পরবর্তী মাসের ১ তারিখ থেকে বকেয়া শোধ না হওয়া পর্যন্ত ১০০% খরচ নিজেকে দিতে হবে।" },
        { t: "2) ভিসা নবায়ন সীমিত", b: "৩ বার পর্যন্ত সর্বোচ্চ ৬ মাস নবায়ন; ৪র্থ বারে ভিসা নবায়ন প্রত্যাখ্যান করা হবে।" }
      ],
      s2AutoTitle: "💳 অটো-পে এবং রিফান্ড অ্যাকাউন্ট",
      s2AutoBody: "• অটো-পে-তে মাসে ২০০ ওন ছাড়। nhis.or.kr বা 1577-1000 (7) নম্বরে আবেদন করুন।",
      s3Title: "👨‍👩‍👧‍👦 পারিবারিক কাগজপত্রের নিয়ম",
      s3Elig: "• স্বামী/স্ত্রী এবং ১৯ বছরের কম সন্তান (কোরিয়ায় একই ঠিকানা থাকতে হবে)।\n• দ্রষ্টব্য: আঞ্চলিক বীমায় পরিবার একত্রীকরণ (세대합가) এবং কর্মজীবীর নির্ভরশীল সদস্য (피부양자) দুটি আলাদা নিয়ম।",
      s3StepsTitle: "📄 বিদেশী কাগজপত্রের ৩ ধাপ",
      s3Steps: [
        "ধাপ ১ · নিজ দেশ থেকে সনদ সংগ্রহ",
        "ধাপ ২ · পররাষ্ট্র মন্ত্রণালয় / Apostille / দূতাবাস সত্যায়ন",
        "ধাপ ৩ · কোরিয়ান অনুবাদ ও নোটারি (বা অনুবাদ প্রশাসনিক স্ক্রাইভেনার)"
      ],
      s3ValidTitle: "⏳ কাগজপত্রের মেয়াদ",
      s3ValidBody: "• কোরিয়া থেকে ইস্যুকৃত: ৩ মাস\n• বিদেশ থেকে ইস্যুকৃত: ৯ মাস\n※ পিতা-মাতা ও সন্তানের সম্পর্কের কাগজপত্রের কোনো মেয়াদসীমা নেই।",
      footerTitle: "다온행정사 · DAON Visa & Immigration Korea",
      footerDesc: "স্বাস্থ্য বীমা ও ভিসা পরামর্শের জন্য যোগাযোগ করুন:",
      footerPhones: "📞 010-7501-1345 / 010-8676-3388 · 7255-1345 / 7212-0021",
      footerBtn: "Facebook পেজ দেখুন →"
    },
    uz: {
      badge: "📘 DAON Visa & Immigration Korea",
      badgeUrl: "https://www.facebook.com/profile.php?id=61596826095438",
      title: "Koreyada chet elliklar uchun Milliy Tibbiy Sugʻurta (NHIS) qoʻllanmasi",
      sub: "6 oylik majburiy qoida, darhol kirish vizalari (F-5·F-6·D-2·E-9), qarzdorlikda viza cheklovi va oilaviy hujjatlar (2024–2026)",
      tabs: ["1. 10 soniyada tekshirish", "2. Qarzdorlik va viza", "3. Oila va hujjatlar"],
      diagTitle: "🔍 Qachondan tibbiy sugʻurtaga aʼzo boʻlasiz?",
      qVisa: "1) Viza turingizni tanlang:",
      vOpts: [
        { id: "gen", label: "Oddiy uzoq muddatli viza (F-1·F-2·F-3·D-7·D-8·D-10·E-7·H-2 va b.)" },
        { id: "imm", label: "Darhol aʼzo boʻladigan viza (F-5·F-6·D-2·D-4-3·E-9)" },
        { id: "emp", label: "Ishxona orqali sugʻurta (직장가입자)" },
        { id: "dep", label: "Ishchining oila aʼzosi / qaramogʻidagilar (피부양자)" },
        { id: "f4stu", label: "F-4 talaba" }
      ],
      diagRes: {
        gen: { ok: false, t: "⏳ Koreyada 6 oy yashagandan keyingi kundan boshlab MAJBURIY aʼzo boʻlasiz", d: "6 oy ichida chet elga chiqish kunlari jami 30 kundan oshmasa, uzluksiz yashagan deb hisoblanadi. Bir martada 30 kundan koʻp chiqilsa, qayta kirgan kundan boshlab 6 oy qaytadan sanaladi." },
        imm: { ok: true, t: "✅ Kirgan kundan (yoki ARC olgan kundan) DARHOL aʼzo boʻlasiz", d: "F-5, F-6, D-2, D-4-3, E-9 vizalari 6 oy kutmaydi." },
        emp: { ok: true, t: "🏢 Ish boshlagan kundan ishxona sugʻurtasiga kirasiz", d: "Ish beruvchi 14 kun ichida roʻyxatdan oʻtkazishi shart, toʻlov 50/50 boʻlinadi." },
        dep: { ok: false, t: "⚠️ 2024.04.03 dan keyin kelganlar qoida tariqasida 6 oy yashashi kerak (turmush oʻrtoq va 19 yoshgacha bolalar bundan mustasno)", d: "Turmush oʻrtoq, 19 yoshga toʻlmagan farzandlar hamda D-2, D-4-3, E-9, F-5, F-6 vizalilar darhol roʻyxatdan oʻta oladi." },
        f4stu: { ok: true, t: "🎓 Oʻqishga kirgan kundan boshlab (talaba chegirmasi bilan)", d: "Oʻqish joyidan maʼlumotnomani (재학증명서) NHIS boʻlimiga topshiring." }
      },
      s1Title: "📋 Roʻyxatdan oʻtish va NHIS boʻlimiga borish shart boʻlgan holatlar",
      s1List: [
        { t: "Avtomatik roʻyxatga olish", b: "6 oy toʻlgach, NHIS avtomatik tarzda roʻyxatga oladi va yashash manzilingizga toʻlov qogʻozini yuboradi." },
        { t: "Quyidagi hollarda NHIS boʻlimiga shaxsan boring", b: "• Avtomatik roʻyxatga olinmagan boʻlsangiz\n• Turmush oʻrtoq va voyaga yetmagan bolalarni bir oilaga birlashtirish (세대합가) uchun\n• F-4 talaba chegirmasini rasmiylashtirish uchun" },
        { t: "1 oydan koʻp muddatga chet elga chiqish", b: "1 oydan ortiq muddatga chiqilsa, chiqqan kunning ertasidan sugʻurta toʻxtatiladi." }
      ],
      s2Title: "⚠️ Toʻlov kechiktirilganda (qarzdorlik) 2 ta jiddiy xavf",
      s2Warn: "Sugʻurta badali har oyning 25-sanasigacha keyingi oy uchun oldindan toʻlanadi:",
      s2Cards: [
        { t: "1) Tibbiy imtiyozlar toʻxtatiladi", b: "Muddatdan (25-sana) keyingi oyning 1-sanasidan qarz toʻliq toʻlanguncha shifoxona xarajatini 100% oʻzingiz toʻlaysiz va keyin ham qaytarilmaydi." },
        { t: "2) Viza uzaytirish cheklanadi", b: "Qarz maʼlumoti Immigratsiya xizmatiga uzatiladi. 3 martagacha faqat 6 oygacha qisqa muddatga uzaytiriladi, 4-martada qarz boʻlsa viza uzaytirish RAD ETILADI." }
      ],
      s2AutoTitle: "💳 Avtomatik toʻlov va qaytarib olish hisob raqami",
      s2AutoBody: "• Avtomatik toʻlovda oyiga 200 von chegirma beriladi.\n• Ariza: nhis.or.kr, The건강보험 ilovasi, 1577-1000 (7-tugma) yoki NHIS boʻlimi.",
      s3Title: "👨‍👩‍👧‍👦 Oilani birlashtirish va hujjatlar talabi",
      s3Elig: "• Qonuniy turmush oʻrtoq va 19 yoshga toʻlmagan bolalar (Koreyadagi yashash manzili bir xil boʻlishi shart).\n• Eslatma: Hududiy sugʻurta oilasini birlashtirish (세대합가) ishchi qaramogʻidagi aʼzo (피부양자) tartibidan alohida.",
      s3StepsTitle: "📄 Chet el hujjatlarini tayyorlashning 3 bosqichi",
      s3Steps: [
        "1-bosqich · Oʻz davlatidan olish: Nikoh yoki tugʻilganlik guvohnomasi (kamida 2 ta shaxsiy maʼlumot koʻrsatilgan).",
        "2-bosqich · Tasdiqlash: Tashqi ishlar vazirligi, Apostil (Apostille) yoki Koreyadagi elchixona tasdigʻi.",
        "3-bosqich · Koreys tiliga notarial tarjima: Koreyadagi notarius yoki litsenziyalangan tarjimon-maʼmuriyatchi (외국어번역행정사) orqali."
      ],
      s3ValidTitle: "⏳ Hujjatlarning amal qilish muddati",
      s3ValidBody: "• Koreyada berilgan hujjatlar: 3 oy\n• Chet elda berilgan hujjatlar: 9 oy\n※ Ota-ona va bola munosabatini tasdiqlovchi hujjatlarda muddat cheklovi yoʻq.",
      footerTitle: "다온행정사 · DAON Visa & Immigration Korea",
      footerDesc: "Tibbiy sugʻurta, oilani birlashtirish, notarial tarjima va viza uzaytirish boʻyicha maslahatlar:",
      footerPhones: "📞 010-7501-1345 / 010-8676-3388 · 7255-1345 / 7212-0021",
      footerBtn: "Facebook sahifasiga oʻtish →"
    },
    ur: {
      badge: "📘 DAON Visa & Immigration Korea",
      badgeUrl: "https://www.facebook.com/profile.php?id=61596826095438",
      title: "کوریا میں غیر ملکیوں کے لیے نیشنل ہیلتھ انشورنس (NHIS) گائیڈ",
      sub: "6 ماہ کا لازمی اصول، فوری ویزے (F-5·F-6·D-2·E-9)، واجبات پر ویزا پابندی اور خاندانی دستاویزات (2024–2026)",
      tabs: ["1. 10 سیکنڈ چیک · شرائط", "2. بقایاجات اور ویزا", "3. فیملی اور دستاویزات"],
      diagTitle: "🔍 آپ ہیلتھ انشورنس میں کب شامل ہوں گے؟",
      qVisa: "1) اپنا ویزا منتخب کریں:",
      vOpts: [
        { id: "gen", label: "عام طویل مدتی ویزا (F-1·F-2·F-3·D-7·D-8·D-10·E-7·H-2 وغیرہ)" },
        { id: "imm", label: "فوری شمولیت والا ویزا (F-5·F-6·D-2·D-4-3·E-9)" },
        { id: "emp", label: "کمپنی ملازم انشورنس (직장가입자)" },
        { id: "dep", label: "ملازم کے زیر کفالت افراد (피부양자)" },
        { id: "f4stu", label: "F-4 طالب علم" }
      ],
      diagRes: {
        gen: { ok: false, t: "⏳ کوریا میں 6 ماہ قیام مکمل ہونے کے اگلے دن سے لازمی شمولیت", d: "اگر 6 ماہ میں بیرون ملک سفر کل 30 دن سے کم ہو تو قیام مسلسل شمار ہوتا ہے۔ ایک بار میں 30 دن سے زیادہ باہر جانے پر واپسی سے دوبارہ 6 ماہ شمار ہوں گے۔" },
        imm: { ok: true, t: "✅ آمد کی تاریخ (یا ARC ملنے کی تاریخ) سے فوری شمولیت", d: "F-5، F-6، D-2، D-4-3 اور E-9 ویزا والوں کو 6 ماہ انتظار نہیں کرنا پڑتا۔" },
        emp: { ok: true, t: "🏢 ملازمت کے پہلے دن سے کمپنی انشورنس", d: "آجر 14 دن میں رجسٹر کرے گا اور پریمیم 50/50 ادا ہوگا۔" },
        dep: { ok: false, t: "⚠️ 3 اپریل 2024 کے بعد آنے والوں کے لیے اصولی طور پر 6 ماہ قیام ضروری ہے", d: "البتہ شریک حیات، 19 سال سے کم عمر بچے اور D-2، D-4-3، E-9، F-5، F-6 ویزا والے فوری شامل ہو سکتے ہیں۔" },
        f4stu: { ok: true, t: "🎓 داخلے کی تاریخ سے شمولیت (طالب علم رعایت کے ساتھ)", d: "قریبی NHIS برانچ میں داخلے کا سرٹیفکیٹ جمع کرائیں۔" }
      },
      s1Title: "📋 رجسٹریشن کا طریقہ اور برانچ جانے کی صورتیں",
      s1List: [
        { t: "خودکار رجسٹریشن", b: "6 ماہ مکمل ہونے پر NHIS خودکار رجسٹر کر کے پتے پر بل بھیج دیتا ہے۔" },
        { t: "ان صورتوں میں NHIS برانچ جانا ضروری ہے", b: "• خودکار رجسٹریشن نہ ہوئی ہو\n• شریک حیات اور بچوں کو ایک خاندان میں شامل کرنا ہو (세대합가)\n• F-4 طالب علم کی رعایت لینی ہو" }
      ],
      s2Title: "⚠️ پریمیم بقایا ہونے کے 2 بڑے نقصانات",
      s2Warn: "پریمیم ہر ماہ کی 25 تاریخ تک اگلے ماہ کے لیے پیشگی ادا کیا جاتا ہے:",
      s2Cards: [
        { t: "1) ہسپتال کی سہولت معطل", b: "مقررہ تاریخ کے اگلے ماہ کی 1 تاریخ سے ادائیگی تک 100% علاج کا خرچ خود دینا ہوگا اور بعد میں واپس نہیں ملے گا۔" },
        { t: "2) ویزا توسیع پر پابندی", b: "3 بار تک صرف 6 ماہ یا اس سے کم کی توسیع ملے گی، چوتھی بار واجبات ہونے پر ویزا توسیع مسترد کر دی جائے گی۔" }
      ],
      s2AutoTitle: "💳 آٹو پے اور ریفنڈ اکاؤنٹ",
      s2AutoBody: "• آٹو پے پر ماہانہ 200 وون رعایت۔ nhis.or.kr، ایپ یا 1577-1000 (نمبر 7) پر درخواست دیں۔",
      s3Title: "👨‍👩‍👧‍👦 خاندانی شمولیت اور دستاویزات کے اصول",
      s3Elig: "• قانونی شریک حیات اور 19 سال سے کم عمر بچے (کوریا میں رہائشی پتہ ایک ہونا ضروری ہے)۔\n• نوٹ: مقامی انشورنس میں خاندان کو یکجا کرنا (세대합가) اور ملازم کے زیر کفالت فرد (피부양자) دو الگ قوانین ہیں۔",
      s3StepsTitle: "📄 غیر ملکی دستاویزات کے 3 مراحل",
      s3Steps: [
        "مرحلہ 1 · اپنے ملک سے نکاح نامہ یا پیدائش کا سرٹیفکیٹ حاصل کریں۔",
        "مرحلہ 2 · وزارت خارجہ / Apostille / کوریا میں سفارت خانے سے تصدیق کرائیں۔",
        "مرحلہ 3 · کوریائی ترجمہ اور نوٹری یا لائسنس یافتہ مترجم (외국어번역행정사) سے تصدیق۔"
      ],
      s3ValidTitle: "⏳ دستاویزات کی میعاد",
      s3ValidBody: "• کوریا سے جاری شدہ: 3 ماہ\n• بیرون ملک سے جاری شدہ: 9 ماہ\n※ والدین اور بچوں کے رشتے کی دستاویزات کی کوئی میعاد نہیں ہے۔",
      footerTitle: "다온행정사 · DAON Visa & Immigration Korea",
      footerDesc: "ہیلتھ انشورنس، فیملی رجسٹریشن اور ویزا توسیع کے مشورے کے لیے رابطہ کریں:",
      footerPhones: "📞 010-7501-1345 / 010-8676-3388 · 7255-1345 / 7212-0021",
      footerBtn: "Facebook صفحہ دیکھیں →"
    }
  };

  var state = { lang: window.DEFAULT_LANG || "mn", tab: 0, visa: "gen" };
  var root = document.getElementById("app");
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function render() {
    root.setAttribute("dir", state.lang === "ur" ? "rtl" : "ltr");
    var t = T[state.lang] || T.mn;
    var html = "";
    html += '<div class="topbar">';
    html += '<a class="fb-badge" href="' + esc(t.badgeUrl) + '" target="_blank" rel="noopener">' + esc(t.badge) + '</a>';
    html += '<div class="lang-switch">';
    LANGS.forEach(function (l) {
      html += '<button class="lang-btn' + (state.lang === l.code ? " active" : "") + '" data-lang="' + l.code + '">' + esc(l.label) + '</button>';
    });
    html += '</div></div>';

    html += '<div class="hero">';
    html += '<h1>' + esc(t.title) + '</h1>';
    html += '<p>' + esc(t.sub) + '</p>';
    html += '</div>';

    html += '<div class="tabs">';
    t.tabs.forEach(function (tb, idx) {
      html += '<button class="tab-btn' + (state.tab === idx ? " active" : "") + '" data-tab="' + idx + '">' + esc(tb) + '</button>';
    });
    html += '</div>';

    if (state.tab === 0) {
      html += '<div class="card"><h2>' + esc(t.diagTitle) + '</h2>';
      html += '<div class="q-group"><div class="q-label">' + esc(t.qVisa) + '</div><div class="opt-row">';
      t.vOpts.forEach(function (o) {
        html += '<button class="opt-btn' + (state.visa === o.id ? " active" : "") + '" data-visa="' + o.id + '">' + esc(o.label) + '</button>';
      });
      html += '</div></div>';

      var res = t.diagRes[state.visa];
      html += '<div class="result-box ' + (res.ok ? "ok" : "warn") + '">';
      html += '<div style="font-weight:800;font-size:16px;margin-bottom:6px;">' + esc(res.t) + '</div>';
      html += '<div style="font-size:14px;">' + esc(res.d) + '</div>';
      html += '</div></div>';

      html += '<div class="card"><h2>' + esc(t.s1Title) + '</h2>';
      t.s1List.forEach(function (it) {
        html += '<div style="border:1px solid #dce6f5;border-radius:12px;padding:12px;margin-bottom:10px;background:#fbfdff;">';
        html += '<div style="font-weight:800;font-size:15px;color:#0b57d0;margin-bottom:4px;">' + esc(it.t) + '</div>';
        html += '<div style="font-size:13.5px;white-space:pre-line;color:#334760;">' + esc(it.b) + '</div>';
        html += '</div>';
      });
      html += '</div>';
    }

    if (state.tab === 1) {
      html += '<div class="card"><h2>' + esc(t.s2Title) + '</h2>';
      html += '<div class="result-box warn" style="margin-bottom:12px;"><div style="font-size:14px;font-weight:700;">' + esc(t.s2Warn) + '</div></div>';
      t.s2Cards.forEach(function (c) {
        html += '<div style="border:1px solid #f4c7c3;border-radius:12px;padding:12px;margin-bottom:10px;background:#fff8f7;">';
        html += '<div style="font-weight:800;font-size:15px;color:#c5221f;margin-bottom:4px;">' + esc(c.t) + '</div>';
        html += '<div style="font-size:13.5px;white-space:pre-line;color:#334760;">' + esc(c.b) + '</div>';
        html += '</div>';
      });
      html += '<div style="border:1px solid #dce6f5;border-radius:12px;padding:12px;background:#f4f8ff;">';
      html += '<div style="font-weight:800;font-size:15px;color:#0b57d0;margin-bottom:4px;">' + esc(t.s2AutoTitle) + '</div>';
      html += '<div style="font-size:13.5px;white-space:pre-line;color:#334760;">' + esc(t.s2AutoBody) + '</div>';
      html += '</div></div>';
    }

    if (state.tab === 2) {
      html += '<div class="card"><h2>' + esc(t.s3Title) + '</h2>';
      html += '<div style="background:#f4f8ff;border-radius:10px;padding:11px 12px;font-size:13.5px;white-space:pre-line;color:#1b3b70;font-weight:600;margin-bottom:12px;">' + esc(t.s3Elig) + '</div>';
      html += '<h3>' + esc(t.s3StepsTitle) + '</h3>';
      t.s3Steps.forEach(function (st) {
        html += '<div style="border:1px solid #dce6f5;border-radius:10px;padding:10px 12px;margin-bottom:8px;background:#fbfdff;font-size:13.5px;color:#2c3e55;">' + esc(st) + '</div>';
      });
      html += '<div style="border:1px solid #f9d99a;border-radius:12px;padding:12px;margin-top:10px;background:#fffbeb;">';
      html += '<div style="font-weight:800;font-size:14.5px;color:#9a6700;margin-bottom:4px;">' + esc(t.s3ValidTitle) + '</div>';
      html += '<div style="font-size:13.5px;white-space:pre-line;color:#573b00;">' + esc(t.s3ValidBody) + '</div>';
      html += '</div></div>';
    }

    html += '<div class="card" style="background:#162235;color:#fff;margin-top:14px;">';
    html += '<div style="font-weight:800;font-size:16px;margin-bottom:6px;">' + esc(t.footerTitle) + '</div>';
    html += '<div style="font-size:13.5px;opacity:0.9;margin-bottom:8px;">' + esc(t.footerDesc) + '</div>';
    html += '<div style="font-size:13.5px;font-weight:700;color:#9cc2ff;margin-bottom:10px;">' + esc(t.footerPhones) + '</div>';
    html += '<a href="' + esc(t.badgeUrl) + '" target="_blank" rel="noopener" style="display:inline-block;background:#2575fc;color:#fff;text-decoration:none;padding:9px 14px;border-radius:10px;font-weight:700;font-size:13px;">' + esc(t.footerBtn) + '</a>';
    html += '</div>';

    root.innerHTML = html;

    root.querySelectorAll("[data-lang]").forEach(function (b) {
      b.onclick = function () { state.lang = b.getAttribute("data-lang"); render(); };
    });
    root.querySelectorAll("[data-tab]").forEach(function (b) {
      b.onclick = function () { state.tab = parseInt(b.getAttribute("data-tab"), 10); render(); };
    });
    root.querySelectorAll("[data-visa]").forEach(function (b) {
      b.onclick = function () { state.visa = b.getAttribute("data-visa"); render(); };
    });
  }

  render();
})();
