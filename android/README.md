# 한끼백반 — Android (Trusted Web Activity)

`https://at6dole3-cmyk.github.io/baekban/` 를 전체화면 앱으로 감싼 **Google Play 업로드용 안드로이드 프로젝트**입니다.
웹앱(PWA)이 본체이고, 이 프로젝트는 그 PWA를 네이티브 앱처럼 띄우는 껍데기(TWA)입니다.

| 항목 | 값 |
| --- | --- |
| applicationId | `kr.maxdrive.baekban` |
| 앱 이름 | 한끼백반 |
| minSdk / targetSdk / compileSdk | 24 / 36 / 36 |
| AGP / Gradle / JDK | 8.9.2 / 8.11.1 / 17 |
| 위치 권한 위임 | `ExtraFeaturesService` (locationdelegation) → 앱 안에서 "내 위치로" 동작 |
| 개인정보처리방침 | https://at6dole3-cmyk.github.io/baekban/privacy.html |

## 이미 만들어 둔 빌드 결과물 (2026-12-14)
같은 커밋의 로컬 빌드에서 아래가 생성되었습니다(업로드 키로 서명 완료).

- `app-release.aab` — **Play Console 업로드용**
- `app-release.apk` — 폰에 바로 설치해 확인하는 용도

빌드 결과물은 저장소에 넣지 않았습니다. 필요하면 `Downloads`에 첨부된 파일이나 아래 빌드 방법으로 다시 만드세요.

## 다시 빌드하기 (GitHub Actions)
1. `ci/android-build.yml` 을 저장소의 `.github/workflows/android-build.yml` 로 옮깁니다.
   (Pickle의 GitHub 연결에는 workflow 쓰기 권한이 없어 대신 옮길 수 없었습니다. GitHub 웹에서
   `Add file → Create new file` 후 경로를 `.github/workflows/android-build.yml` 로 지정해 붙여넣으면 됩니다.)
2. Actions → **Android Build (TWA · APK/AAB)** → Run workflow
3. Artifacts 에서 `baekban-builds` 다운로드

### 서명 키 (중요)
업로드 키가 없으면 debug 키로 서명되어 스토어에 올릴 수 없습니다. 아래 4개 시크릿을 넣으세요.

| 시크릿 | 값 |
| --- | --- |
| `KEYSTORE_BASE64` | 업로드 키 파일(.p12/.jks)을 base64로 인코딩한 문자열 |
| `KEYSTORE_PASSWORD` | 키 저장소 비밀번호 |
| `KEY_ALIAS` | 키 별칭 (`upload`) |
| `KEY_PASSWORD` | 키 비밀번호 |

```bash
base64 -w0 upload.p12 > upload.p12.b64   # 이 내용을 KEYSTORE_BASE64 에
```

## 전체화면(TWA) 인증 — assetlinks
앱이 주소창 없이 뜨려면 `https://at6dole3-cmyk.github.io/.well-known/assetlinks.json` 의
`sha256_cert_fingerprints` 에 **서명 인증서 지문**이 있어야 합니다. 현재 업로드 키 지문이 들어가 있습니다.

- 지문 확인: 빌드 로그의 `Signer #1 certificate SHA-256 digest`
- Play에 올리면 Google이 **앱 서명 키**로 다시 서명합니다. Play Console → 앱 → 설정 → 앱 무결성 →
  **앱 서명 인증서**의 SHA-256을 assetlinks.json 배열에 **추가**해야 설치본에서도 전체화면이 됩니다.
- 인증 전에는 **주소창 있는 Custom Tab** 으로 열립니다(동작은 동일).

## Google Play Console 등록 순서
1. Play Console 계정(1회 25달러) · 개발자 신원 확인
2. 앱 만들기 → 이름 `한끼백반`, 기본 언어 한국어, 앱(무료)
3. **앱 콘텐츠** 설문 — 광고 없음 / 콘텐츠 등급 / 타깃층(만 13세 이상) / 데이터 보안
   - 데이터 보안: 수집·공유하는 데이터 없음, 위치는 앱 내 처리로 신고
   - 개인정보처리방침 URL: `https://at6dole3-cmyk.github.io/baekban/privacy.html`
4. **스토어 등록정보** — 아이콘 512×512 `store/store-icon-512.png`,
   그래픽 이미지 1024×500 `store/store-feature-1024x500.png`, 휴대전화 스크린샷 2장 이상,
   문안은 `store/store-listing.md`
5. **프로덕션 → 새 버전 만들기** → `app-release.aab` 업로드
6. 심사 제출 (보통 1~7일)

## 로컬 빌드
```bash
export JAVA_HOME=/path/to/jdk17
export ANDROID_SDK_ROOT=$HOME/Android/Sdk
KEYSTORE_PATH=/path/upload.p12 KEYSTORE_PASSWORD=... KEY_ALIAS=upload KEY_PASSWORD=... \
  gradle :app:bundleRelease
```
