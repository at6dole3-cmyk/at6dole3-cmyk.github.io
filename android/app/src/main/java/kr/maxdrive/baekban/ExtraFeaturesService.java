package kr.maxdrive.baekban;

import com.google.androidbrowserhelper.locationdelegation.LocationDelegationExtraCommandHandler;
import com.google.androidbrowserhelper.trusted.DelegationService;

/**
 * TWA 안에서 웹의 위치 요청(navigator.geolocation)을 안드로이드 위치 권한으로 처리한다.
 * 이 서비스가 없으면 앱 안에서 '내 위치로'가 동작하지 않는다.
 */
public class ExtraFeaturesService extends DelegationService {
    public ExtraFeaturesService() {
        registerExtraCommandHandler(new LocationDelegationExtraCommandHandler());
    }
}
