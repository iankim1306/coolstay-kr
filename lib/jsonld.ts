// 구조화 데이터(JSON-LD) 생성기.
//
// 2026-11-24: 호텔 섹션을 걷어내면서 호텔용 생성기(hotelJsonLd · itemListJsonLd ·
// linkListJsonLd · faqJsonLd · touristDestinationJsonLd · attractionJsonLd ·
// hotelReviewJsonLd · searchActionJsonLd)를 전부 제거했다.
//
// 🔴 여기가 함정이었다: 이 파일이 './hotels' 를 import 하고 있어서 /info 글 한 장을
// 그리는 데에도 lib/hotels.json(16MB)이 번들에 딸려 들어왔다. 지금 남은 넷은
// 호텔 데이터를 쓰지 않으므로 import 를 없앴다.

const SITE = 'https://coolstay.kr'
const BRAND = '쿨스테이'

type BreadcrumbItem = { name: string; url: string }

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  }
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BRAND,
    alternateName: 'COOLSTAY',
    url: SITE,
    logo: `${SITE}/icon.svg`,
    description: '국내 숙박·여행 지원 제도와 숙소 예약·안전 정보를 공식 자료 기준으로 정리하는 정보 사이트',
  }
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: BRAND,
    alternateName: 'COOLSTAY',
    url: SITE,
    inLanguage: 'ko-KR',
  }
}

export function ldJson(data: unknown) {
  return {
    type: 'application/ld+json',
    dangerouslySetInnerHTML: { __html: JSON.stringify(data) },
  }
}
