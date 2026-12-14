# 한끼백반 — Android (Trusted Web Activity)

`https://at6dole3-cmyk.github.io/baekban/` 를 전체화면 앱으로 감싼 **Play 스토어 업로드용 안드로이드 프로젝트**입니다.
웹앱(PWA)이 본체이고, 이 프로젝트는 그 PWA를 네이티브 앱처럼 띄우는 껍데기(TWA)입니다.

- applicationId: `kr.maxdrive.baekban`
- minSdk 24 · targetSdk 35 · compileSdk 35
- 위치 권한 위임: `ExtraFeaturesService` (locationdelegation) → 앱 안에서 "내 위치로" 동작
- 빌드: GitHub Actions `.github/workflows/android-build.yml`

## 빌드 결과물 받기
Actions → **Android Build (TWA · APK/AAB)** → 실행 → Artifacts
- `baekban-release-apk` : 폰에 바로 설치해 보는 APK
- `baekban-release-aab` : Google Play Console 업로드용 AAB
- `baekban-debug-apk` : 디버그 빌드

## 서명 키 (중요)
업로드 키가 없으면 debug 키로 서명되어 스토어에 올릴 수 없습니다.
아래 4개 저장소 시크릿을 넣으면 업로드 키로 서명합니다.

| 시크릿 | 값 |
| --- | --- |
| `KEYSTORE_BASE64` | 업로드 키 파일(.p12/.jks)을 base64로 인코딩한 문자열 |
| `KEYSTORE_PASSWORD` | 키 저장소 비밀번호 |
| `KEY_ALIAS` | 키 별칭 (예: `upload`) |
| `KEY_PASSWORD` | 키 비밀번호 |

```bash
base64 -w0 upload.p12 > upload.p12.b64
# GitHub → Settings → Secrets and variables → Actions → New repository secret
```

## 전체화면(TWA) 인증 — assetlinks
앱이 주소창 없이 전체화면으로 뜨려면 `https://at6dole3-cmyk.github.io/.well-known/assetlinks.json` 이
아래 내용과 일치해야 합니다(지문은 빌드 로그의 "서명 인증서 SHA-256").

```json
[{
  "relation": ["delegate_permission/common.handle_all_urls"],
  "target": {
    "namespace": "android_app",
    "package_name": "kr.maxdrive.baekban",
    "sha256_cert_fingerprints": ["<업로드 키 지문>", "<Play 앱 서명 키 지문>"]
  }
}]
```

- 인증이 안 되면 앱이 **주소창 있는 Custom Tab** 으로 열립니다(동작은 동일).
- Play에 올리면 Google이 **앱 서명 키**로 다시 서명하므로, Play Console → 앱 → 설정 → 앱 무결성 → 앱 서명 인증서의
  SHA-256을 위 배열에 **추가**해야 설치본에서도 전체화면이 됩니다.

## Google Play Console 등록 순서
1. Play Console 계정(1회 25달러) · 개발자 신원 확인
2. 앱 만들기 → 이름 `한끼백반`, 기본 언어 한국어, 앱(무료)
3. **앱 콘텐츠** 설문: 광고 없음, 콘텐츠 등급, 타깃층(만 13세 이상), 데이터 보안
   - 데이터 보안: "수집/공유하는 사용자 데이터 없음" + 위치는 **앱 내 처리·수집 안 함**으로 신고
   - 개인정보처리방침 URL: `https://at6dole3-cmyk.github.io/baekban/privacy.html`
4. **스토어 등록정보**: 아이콘 512×512(`store/store-icon-512.png`), 그래픽 이미지 1024×500(`store/store-feature-1024x500.png`),
   휴대전화 스크린샷 2장 이상, 짧은 설명/자세한 설명(`store/store-listing.md`)
5. **프로덕션 → 새 버전 만들기** → `baekban-release-aab` 업로드
6. 심사 제출 (보통 1~7일)

## 로컬 빌드
```bash
export ANDROID_SDK_ROOT=$HOME/Android/Sdk
KEYSTORE_PATH=/path/upload.p12 KEYSTORE_PASSWORD=... KEY_ALIAS=upload KEY_PASSWORD=... \
  gradle :app:bundleRelease
```
