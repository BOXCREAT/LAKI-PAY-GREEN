(function () {
    var c = {};
    function trans(e, f) {
        var g = arguments['length'] === 0x1 ? [arguments[0x0]] : Array['apply'](null, arguments);
        c[g[0x0]] = g;
        return '';
    }
    function regTextVar(h, i) {
        var j = ![];
        i = i['toLowerCase']();
        var k = function () {
            var t = this['get']('data');
            t['updateText'](t['translateObjs'][h]);
        };
        var l = function (u) {
            var v = u['data']['nextSelectedIndex'];
            if (v >= 0x0) {
                var w = u['source']['get']('items')[v];
                var x = function () {
                    w['unbind']('start', x, this);
                    k['call'](this);
                };
                w['bind']('start', x, this);
            } else
                k['call'](this);
        };
        var m = function (y) {
            return function (z) {
                if (y in z) {
                    k['call'](this);
                }
            }['bind'](this);
        };
        var n = function (A, B) {
            return function (C, D) {
                if (A == C && B in D) {
                    k['call'](this);
                }
            }['bind'](this);
        };
        var o = function (E, F, G) {
            for (var H = 0x0; H < E['length']; ++H) {
                var I = E[H];
                var J = I['get']('selectedIndex');
                if (J >= 0x0) {
                    var K = F['split']('.');
                    var L = I['get']('items')[J];
                    if (G !== undefined && !G['call'](this, L))
                        continue;
                    for (var M = 0x0; M < K['length']; ++M) {
                        if (L == undefined)
                            return '';
                        L = 'get' in L ? L['get'](K[M]) : L[K[M]];
                    }
                    return L;
                }
            }
            return '';
        };
        var p = function (N) {
            var O = N['get']('player');
            return O !== undefined && O['get']('viewerArea') == this['getMainViewer']();
        };
        switch (i) {
        case 'title':
        case 'subtitle':
            var r = function () {
                switch (i) {
                case 'title':
                    return 'media.label';
                case 'subtitle':
                    return 'media.data.subtitle';
                }
            }();
            if (r) {
                return function () {
                    var P = this['_getPlayListsWithViewer'](this['getMainViewer']());
                    if (!j) {
                        for (var Q = 0x0; Q < P['length']; ++Q) {
                            P[Q]['bind']('changing', l, this);
                        }
                        j = !![];
                    }
                    return o['call'](this, P, r, p);
                };
            }
            break;
        default:
            if (i['startsWith']('quiz.') && 'Quiz' in TDV) {
                var s = undefined;
                var r = function () {
                    switch (i) {
                    case 'quiz.questions.answered':
                        return TDV['Quiz']['PROPERTY']['QUESTIONS_ANSWERED'];
                    case 'quiz.question.count':
                        return TDV['Quiz']['PROPERTY']['QUESTION_COUNT'];
                    case 'quiz.items.found':
                        return TDV['Quiz']['PROPERTY']['ITEMS_FOUND'];
                    case 'quiz.item.count':
                        return TDV['Quiz']['PROPERTY']['ITEM_COUNT'];
                    case 'quiz.score':
                        return TDV['Quiz']['PROPERTY']['SCORE'];
                    case 'quiz.score.total':
                        return TDV['Quiz']['PROPERTY']['TOTAL_SCORE'];
                    case 'quiz.time.remaining':
                        return TDV['Quiz']['PROPERTY']['REMAINING_TIME'];
                    case 'quiz.time.elapsed':
                        return TDV['Quiz']['PROPERTY']['ELAPSED_TIME'];
                    case 'quiz.time.limit':
                        return TDV['Quiz']['PROPERTY']['TIME_LIMIT'];
                    case 'quiz.media.items.found':
                        return TDV['Quiz']['PROPERTY']['PANORAMA_ITEMS_FOUND'];
                    case 'quiz.media.item.count':
                        return TDV['Quiz']['PROPERTY']['PANORAMA_ITEM_COUNT'];
                    case 'quiz.media.questions.answered':
                        return TDV['Quiz']['PROPERTY']['PANORAMA_QUESTIONS_ANSWERED'];
                    case 'quiz.media.question.count':
                        return TDV['Quiz']['PROPERTY']['PANORAMA_QUESTION_COUNT'];
                    case 'quiz.media.score':
                        return TDV['Quiz']['PROPERTY']['PANORAMA_SCORE'];
                    case 'quiz.media.score.total':
                        return TDV['Quiz']['PROPERTY']['PANORAMA_TOTAL_SCORE'];
                    case 'quiz.media.index':
                        return TDV['Quiz']['PROPERTY']['PANORAMA_INDEX'];
                    case 'quiz.media.count':
                        return TDV['Quiz']['PROPERTY']['PANORAMA_COUNT'];
                    case 'quiz.media.visited':
                        return TDV['Quiz']['PROPERTY']['PANORAMA_VISITED_COUNT'];
                    default:
                        var R = /quiz\.([\w_]+)\.(.+)/['exec'](i);
                        if (R) {
                            s = R[0x1];
                            switch ('quiz.' + R[0x2]) {
                            case 'quiz.score':
                                return TDV['Quiz']['OBJECTIVE_PROPERTY']['SCORE'];
                            case 'quiz.score.total':
                                return TDV['Quiz']['OBJECTIVE_PROPERTY']['TOTAL_SCORE'];
                            case 'quiz.media.items.found':
                                return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_ITEMS_FOUND'];
                            case 'quiz.media.item.count':
                                return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_ITEM_COUNT'];
                            case 'quiz.media.questions.answered':
                                return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_QUESTIONS_ANSWERED'];
                            case 'quiz.media.question.count':
                                return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_QUESTION_COUNT'];
                            case 'quiz.questions.answered':
                                return TDV['Quiz']['OBJECTIVE_PROPERTY']['QUESTIONS_ANSWERED'];
                            case 'quiz.question.count':
                                return TDV['Quiz']['OBJECTIVE_PROPERTY']['QUESTION_COUNT'];
                            case 'quiz.items.found':
                                return TDV['Quiz']['OBJECTIVE_PROPERTY']['ITEMS_FOUND'];
                            case 'quiz.item.count':
                                return TDV['Quiz']['OBJECTIVE_PROPERTY']['ITEM_COUNT'];
                            case 'quiz.media.score':
                                return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_SCORE'];
                            case 'quiz.media.score.total':
                                return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_TOTAL_SCORE'];
                            }
                        }
                    }
                }();
                if (r) {
                    return function () {
                        var S = this['get']('data')['quiz'];
                        if (S) {
                            if (!j) {
                                if (s != undefined)
                                    if (s == 'global') {
                                        var U = this['get']('data')['quizConfig'];
                                        var W = U['objectives'];
                                        for (var Y = 0x0, a0 = W['length']; Y < a0; ++Y) {
                                            S['bind'](TDV['Quiz']['EVENT_OBJECTIVE_PROPERTIES_CHANGE'], n['call'](this, W[Y]['id'], r), this);
                                        }
                                    } else {
                                        S['bind'](TDV['Quiz']['EVENT_OBJECTIVE_PROPERTIES_CHANGE'], n['call'](this, s, r), this);
                                    }
                                else
                                    S['bind'](TDV['Quiz']['EVENT_PROPERTIES_CHANGE'], m['call'](this, r), this);
                                j = !![];
                            }
                            try {
                                var a1 = 0x0;
                                if (s != undefined) {
                                    if (s == 'global') {
                                        var U = this['get']('data')['quizConfig'];
                                        var W = U['objectives'];
                                        for (var Y = 0x0, a0 = W['length']; Y < a0; ++Y) {
                                            a1 += S['getObjective'](W[Y]['id'], r);
                                        }
                                    } else {
                                        a1 = S['getObjective'](s, r);
                                    }
                                } else {
                                    a1 = S['get'](r);
                                    if (r == TDV['Quiz']['PROPERTY']['PANORAMA_INDEX'])
                                        a1 += 0x1;
                                }
                                return a1;
                            } catch (a2) {
                                return undefined;
                            }
                        }
                    };
                }
            }
            break;
        }
        return '';
    }
    function createQuizConfig(player, a3) {
        var a4 = {};
        a4['player'] = player;
        a4['playList'] = a3;
        function a5(a8) {
            for (var a9 = 0x0; a9 < a8['length']; ++a9) {
                var aa = a8[a9];
                if ('id' in aa)
                    player[aa['id']] = aa;
            }
        }
        if (a4['questions']) {
            a5(a4['questions']);
            for (var a6 = 0x0; a6 < a4['questions']['length']; ++a6) {
                var a7 = a4['questions'][a6];
                a5(a7['options']);
            }
        }
        if (a4['objectives']) {
            a5(a4['objectives']);
        }
        if (a4['califications']) {
            a5(a4['califications']);
        }
        if (a4['score']) {
            player[a4['score']['id']] = a4['score'];
        }
        if (a4['question']) {
            player[a4['question']['id']] = a4['question'];
        }
        if (a4['timeout']) {
            player[a4['timeout']['id']] = a4['timeout'];
        }
        player['get']('data')['translateObjs'] = c;
        return a4;
    }
    var d = {"scrollBarVisible":"rollOver","backgroundColorDirection":"vertical","class":"Player","scrollBarColor":"#000000","toolTipHorizontalAlign":"center","backgroundColorRatios":[0],"scrollBarWidth":10,"width":"100%","gap":10,"mediaActivationMode":"window","backgroundOpacity":1,"vrPolyfillScale":0.75,"paddingTop":0,"paddingLeft":0,"mouseWheelEnabled":true,"propagateClick":false,"id":"rootPlayer","paddingBottom":0,"horizontalAlign":"left","downloadEnabled":false,"overflow":"hidden","paddingRight":0,"verticalAlign":"top","defaultVRPointer":"laser","definitions": [{"class":"ViewerArea","data":{"name":"Main Viewer"},"toolTipFontFamily":"Arial","playbackBarHeadBackgroundColorDirection":"vertical","subtitlesShadow":false,"playbackBarProgressOpacity":1,"subtitlesBottom":50,"toolTipFontWeight":"normal","width":"100%","toolTipBorderRadius":3,"paddingLeft":0,"toolTipShadowSpread":0,"progressBackgroundColorRatios":[0],"id":"MainViewer","toolTipShadowBlurRadius":3,"playbackBarProgressBackgroundColor":["#3399FF"],"paddingRight":0,"progressRight":0,"toolTipShadowOpacity":1,"transitionMode":"blending","playbackBarProgressBackgroundColorDirection":"vertical","toolTipFontSize":"1.11vmin","playbackBarHeadBorderColor":"#000000","progressOpacity":1,"progressBarBorderColor":"#000000","progressBarBackgroundColorDirection":"vertical","progressBarBackgroundColorRatios":[0],"toolTipTextShadowColor":"#000000","subtitlesTop":0,"subtitlesHorizontalAlign":"center","progressBackgroundColorDirection":"vertical","playbackBarHeadWidth":6,"subtitlesTextShadowBlurRadius":0,"playbackBarProgressBackgroundColorRatios":[0],"playbackBarHeadBackgroundColorRatios":[0,1],"subtitlesFontFamily":"Arial","subtitlesFontSize":"3vmin","playbackBarHeadShadowOpacity":0.7,"subtitlesGap":0,"progressBorderColor":"#000000","subtitlesTextShadowColor":"#000000","playbackBarHeadShadowVerticalLength":0,"progressBarBackgroundColor":["#3399FF"],"subtitlesOpacity":1,"playbackBarBackgroundColor":["#FFFFFF"],"toolTipBorderColor":"#767676","height":"100%","playbackBarProgressBorderSize":0,"toolTipBackgroundColor":"#F6F6F6","progressBackgroundColor":["#FFFFFF"],"playbackBarBorderSize":0,"playbackBarHeadBorderSize":0,"progressBarOpacity":1,"subtitlesBackgroundOpacity":0.2,"subtitlesBorderColor":"#FFFFFF","doubleClickAction":"toggle_fullscreen","progressBottom":0,"subtitlesBorderSize":0,"subtitlesPaddingBottom":5,"minHeight":50,"subtitlesPaddingRight":5,"playbackBarBottom":5,"progressHeight":10,"borderSize":0,"progressBorderSize":0,"translationTransitionDuration":1000,"subtitlesTextDecoration":"none","minWidth":100,"playbackBarHeadShadowBlurRadius":3,"progressBackgroundOpacity":1,"playbackBarHeadShadowHorizontalLength":0,"progressBarBorderRadius":0,"toolTipHorizontalAlign":"center","toolTipTextShadowOpacity":0,"playbackBarOpacity":1,"progressBarBorderSize":0,"toolTipPaddingRight":6,"playbackBarHeight":10,"playbackBarRight":0,"surfaceReticleColor":"#FFFFFF","subtitlesPaddingTop":5,"playbackBarBackgroundColorDirection":"vertical","paddingTop":0,"playbackBarBorderRadius":0,"subtitlesTextShadowOpacity":1,"playbackBarHeadBackgroundColor":["#111111","#666666"],"propagateClick":false,"transitionDuration":500,"toolTipFontColor":"#606060","toolTipShadowVerticalLength":0,"progressBorderRadius":0,"progressLeft":0,"surfaceReticleOpacity":0.6,"paddingBottom":0,"playbackBarBorderColor":"#FFFFFF","toolTipPaddingBottom":4,"playbackBarProgressBorderColor":"#000000","displayTooltipInTouchScreens":true,"surfaceReticleSelectionColor":"#FFFFFF","subtitlesFontWeight":"normal","playbackBarBackgroundOpacity":1,"subtitlesBackgroundColor":"#000000","playbackBarHeadHeight":15,"subtitlesFontColor":"#FFFFFF","subtitlesTextShadowVerticalLength":1,"toolTipTextShadowBlurRadius":3,"toolTipShadowHorizontalLength":0,"surfaceReticleSelectionOpacity":1,"playbackBarHeadShadowColor":"#000000","toolTipPaddingLeft":6,"vrPointerSelectionColor":"#FF6600","toolTipShadowColor":"#333333","firstTransitionDuration":0,"displayTooltipInSurfaceSelection":true,"vrPointerSelectionTime":2000,"playbackBarHeadShadow":true,"subtitlesVerticalAlign":"bottom","toolTipBorderSize":1,"subtitlesTextShadowHorizontalLength":1,"playbackBarProgressBorderRadius":0,"toolTipPaddingTop":4,"toolTipDisplayTime":600,"toolTipFontStyle":"normal","toolTipOpacity":1,"playbackBarHeadBorderRadius":0,"borderRadius":0,"subtitlesPaddingLeft":5,"playbackBarLeft":0,"subtitlesEnabled":true,"shadow":false,"playbackBarHeadOpacity":1,"vrPointerColor":"#FFFFFF"},{"class":"Panorama","hfovMin":"135%","vfov":180,"pitch":0,"id":"panorama_834E70F4_88D8_0F0C_4196_298703A6F3B7","hfovMax":130,"label":trans('panorama_834E70F4_88D8_0F0C_4196_298703A6F3B7.label'),"thumbnailUrl":"media/panorama_834E70F4_88D8_0F0C_4196_298703A6F3B7_t.jpg","hfov":360,"frames":[{"thumbnailUrl":"media/panorama_834E70F4_88D8_0F0C_4196_298703A6F3B7_t.jpg","cube":{"class":"ImageResource","levels":[{"width":12288,"rowCount":4,"url":"media/panorama_834E70F4_88D8_0F0C_4196_298703A6F3B7_0/{face}/0/{row}_{column}.jpg","class":"TiledImageResourceLevel","height":2048,"colCount":24,"tags":"ondemand"},{"width":6144,"rowCount":2,"url":"media/panorama_834E70F4_88D8_0F0C_4196_298703A6F3B7_0/{face}/1/{row}_{column}.jpg","class":"TiledImageResourceLevel","height":1024,"colCount":12,"tags":"ondemand"},{"width":3072,"rowCount":1,"url":"media/panorama_834E70F4_88D8_0F0C_4196_298703A6F3B7_0/{face}/2/{row}_{column}.jpg","class":"TiledImageResourceLevel","height":512,"colCount":6,"tags":["ondemand","preload"]},{"width":12288,"rowCount":1,"url":"media/panorama_834E70F4_88D8_0F0C_4196_298703A6F3B7_0/{face}/vr2gen/0.jpg","class":"TiledImageResourceLevel","height":2048,"colCount":6,"tags":"mobilevr2gen"}]},"class":"CubicPanoramaFrame"}],"data":{"label":"360"},"partial":false},{"arrowKeysAction":"translate","viewerArea":"this.MainViewer","class":"PanoramaPlayer","aaEnabled":true,"mouseControlMode":"drag_rotation","surfaceSelectionEnabled":false,"touchControlMode":"drag_rotation","zoomEnabled":true,"gyroscopeVerticalDraggingEnabled":true,"displayPlaybackBar":true,"id":"MainViewerPanoramaPlayer"},{"class":"PanoramaCamera","hoverFactor":0,"automaticZoomSpeed":10,"initialPosition":{"hfov":120,"yaw":0,"pitch":0,"class":"PanoramaCameraPosition"},"initialSequence":"this.sequence_82DC4A9F_88D8_F33C_41CA_68737099CFFE","id":"panorama_834E70F4_88D8_0F0C_4196_298703A6F3B7_camera"},{"items":[{"player":"this.MainViewerPanoramaPlayer","camera":"this.panorama_834E70F4_88D8_0F0C_4196_298703A6F3B7_camera","class":"PanoramaPlayListItem","media":"this.panorama_834E70F4_88D8_0F0C_4196_298703A6F3B7","end":"this.trigger('tourEnded')"}],"class":"PlayList","id":"mainPlayList"},{"restartMovementOnUserInteraction":false,"movements":[{"yawDelta":18.5,"yawSpeed":7.96,"easing":"cubic_in","class":"DistancePanoramaCameraMovement"},{"yawDelta":323,"yawSpeed":7.96,"easing":"linear","class":"DistancePanoramaCameraMovement"},{"yawDelta":18.5,"yawSpeed":7.96,"easing":"cubic_out","class":"DistancePanoramaCameraMovement"}],"class":"PanoramaCameraSequence","id":"sequence_82DC4A9F_88D8_F33C_41CA_68737099CFFE"}],"scrollBarMargin":2,"backgroundPreloadEnabled":true,"height":"100%","backgroundColor":["#FFFFFF"],"children":["this.MainViewer"],"scripts":{"changePlayListWithSameSpot":TDV.Tour.Script.changePlayListWithSameSpot,"setEndToItemIndex":TDV.Tour.Script.setEndToItemIndex,"stopGlobalAudios":TDV.Tour.Script.stopGlobalAudios,"setComponentsVisibilityByTags":TDV.Tour.Script.setComponentsVisibilityByTags,"isCardboardViewMode":TDV.Tour.Script.isCardboardViewMode,"loadFromCurrentMediaPlayList":TDV.Tour.Script.loadFromCurrentMediaPlayList,"resumePlayers":TDV.Tour.Script.resumePlayers,"keepCompVisible":TDV.Tour.Script.keepCompVisible,"playGlobalAudio":TDV.Tour.Script.playGlobalAudio,"triggerOverlay":TDV.Tour.Script.triggerOverlay,"copyToClipboard":TDV.Tour.Script.copyToClipboard,"resumeGlobalAudios":TDV.Tour.Script.resumeGlobalAudios,"initAnalytics":TDV.Tour.Script.initAnalytics,"_initSplitViewer":TDV.Tour.Script._initSplitViewer,"textToSpeech":TDV.Tour.Script.textToSpeech,"playAudioList":TDV.Tour.Script.playAudioList,"skip3DTransitionOnce":TDV.Tour.Script.skip3DTransitionOnce,"getKey":TDV.Tour.Script.getKey,"getGlobalAudio":TDV.Tour.Script.getGlobalAudio,"getMediaHeight":TDV.Tour.Script.getMediaHeight,"setMainMediaByIndex":TDV.Tour.Script.setMainMediaByIndex,"getMediaByTags":TDV.Tour.Script.getMediaByTags,"_initItemWithComps":TDV.Tour.Script._initItemWithComps,"quizShowScore":TDV.Tour.Script.quizShowScore,"historyGoForward":TDV.Tour.Script.historyGoForward,"openLink":TDV.Tour.Script.openLink,"clone":TDV.Tour.Script.clone,"pauseGlobalAudio":TDV.Tour.Script.pauseGlobalAudio,"textToSpeechComponent":TDV.Tour.Script.textToSpeechComponent,"init":TDV.Tour.Script.init,"downloadFile":TDV.Tour.Script.downloadFile,"setStartTimeVideoSync":TDV.Tour.Script.setStartTimeVideoSync,"playGlobalAudioWhilePlay":TDV.Tour.Script.playGlobalAudioWhilePlay,"setComponentVisibility":TDV.Tour.Script.setComponentVisibility,"fixTogglePlayPauseButton":TDV.Tour.Script.fixTogglePlayPauseButton,"showPopupMedia":TDV.Tour.Script.showPopupMedia,"getMediaWidth":TDV.Tour.Script.getMediaWidth,"syncPlaylists":TDV.Tour.Script.syncPlaylists,"setOverlaysVisibilityByTags":TDV.Tour.Script.setOverlaysVisibilityByTags,"setSurfaceSelectionHotspotMode":TDV.Tour.Script.setSurfaceSelectionHotspotMode,"updateDeepLink":TDV.Tour.Script.updateDeepLink,"initQuiz":TDV.Tour.Script.initQuiz,"getPlayListsWithMedia":TDV.Tour.Script.getPlayListsWithMedia,"getFirstPlayListWithMedia":TDV.Tour.Script.getFirstPlayListWithMedia,"showPopupImage":TDV.Tour.Script.showPopupImage,"showComponentsWhileMouseOver":TDV.Tour.Script.showComponentsWhileMouseOver,"pauseGlobalAudiosWhilePlayItem":TDV.Tour.Script.pauseGlobalAudiosWhilePlayItem,"quizShowTimeout":TDV.Tour.Script.quizShowTimeout,"existsKey":TDV.Tour.Script.existsKey,"getMainViewer":TDV.Tour.Script.getMainViewer,"setMainMediaByName":TDV.Tour.Script.setMainMediaByName,"showPopupPanoramaVideoOverlay":TDV.Tour.Script.showPopupPanoramaVideoOverlay,"setOverlaysVisibility":TDV.Tour.Script.setOverlaysVisibility,"cloneCamera":TDV.Tour.Script.cloneCamera,"unregisterKey":TDV.Tour.Script.unregisterKey,"stopGlobalAudio":TDV.Tour.Script.stopGlobalAudio,"htmlToPlainText":TDV.Tour.Script.htmlToPlainText,"setPanoramaCameraWithCurrentSpot":TDV.Tour.Script.setPanoramaCameraWithCurrentSpot,"autotriggerAtStart":TDV.Tour.Script.autotriggerAtStart,"getComponentsByTags":TDV.Tour.Script.getComponentsByTags,"getPlayListItems":TDV.Tour.Script.getPlayListItems,"getOverlaysByTags":TDV.Tour.Script.getOverlaysByTags,"getOverlays":TDV.Tour.Script.getOverlays,"takeScreenshot":TDV.Tour.Script.takeScreenshot,"getCurrentPlayers":TDV.Tour.Script.getCurrentPlayers,"assignObjRecursively":TDV.Tour.Script.assignObjRecursively,"mixObject":TDV.Tour.Script.mixObject,"getPanoramaOverlaysByTags":TDV.Tour.Script.getPanoramaOverlaysByTags,"quizStart":TDV.Tour.Script.quizStart,"showWindow":TDV.Tour.Script.showWindow,"updateMediaLabelFromPlayList":TDV.Tour.Script.updateMediaLabelFromPlayList,"getPlayListItemByMedia":TDV.Tour.Script.getPlayListItemByMedia,"getPlayListWithItem":TDV.Tour.Script.getPlayListWithItem,"executeFunctionWhenChange":TDV.Tour.Script.executeFunctionWhenChange,"quizSetItemFound":TDV.Tour.Script.quizSetItemFound,"isPanorama":TDV.Tour.Script.isPanorama,"getActiveMediaWithViewer":TDV.Tour.Script.getActiveMediaWithViewer,"changeBackgroundWhilePlay":TDV.Tour.Script.changeBackgroundWhilePlay,"getOverlaysByGroupname":TDV.Tour.Script.getOverlaysByGroupname,"setValue":TDV.Tour.Script.setValue,"setMapLocation":TDV.Tour.Script.setMapLocation,"openEmbeddedPDF":TDV.Tour.Script.openEmbeddedPDF,"_getPlayListsWithViewer":TDV.Tour.Script._getPlayListsWithViewer,"quizFinish":TDV.Tour.Script.quizFinish,"setStartTimeVideo":TDV.Tour.Script.setStartTimeVideo,"getPixels":TDV.Tour.Script.getPixels,"setOverlayBehaviour":TDV.Tour.Script.setOverlayBehaviour,"_getObjectsByTags":TDV.Tour.Script._getObjectsByTags,"startPanoramaWithCamera":TDV.Tour.Script.startPanoramaWithCamera,"_initTwinsViewer":TDV.Tour.Script._initTwinsViewer,"copyObjRecursively":TDV.Tour.Script.copyObjRecursively,"setLocale":TDV.Tour.Script.setLocale,"sendAnalyticsData":TDV.Tour.Script.sendAnalyticsData,"changeOpacityWhilePlay":TDV.Tour.Script.changeOpacityWhilePlay,"updateVideoCues":TDV.Tour.Script.updateVideoCues,"getPanoramaOverlayByName":TDV.Tour.Script.getPanoramaOverlayByName,"getMediaFromPlayer":TDV.Tour.Script.getMediaFromPlayer,"visibleComponentsIfPlayerFlagEnabled":TDV.Tour.Script.visibleComponentsIfPlayerFlagEnabled,"setMediaBehaviour":TDV.Tour.Script.setMediaBehaviour,"stopTextToSpeech":TDV.Tour.Script.stopTextToSpeech,"shareSocial":TDV.Tour.Script.shareSocial,"historyGoBack":TDV.Tour.Script.historyGoBack,"quizShowQuestion":TDV.Tour.Script.quizShowQuestion,"stopAndGoCamera":TDV.Tour.Script.stopAndGoCamera,"pauseCurrentPlayers":TDV.Tour.Script.pauseCurrentPlayers,"setPanoramaCameraWithSpot":TDV.Tour.Script.setPanoramaCameraWithSpot,"pauseGlobalAudios":TDV.Tour.Script.pauseGlobalAudios,"getActivePlayerWithViewer":TDV.Tour.Script.getActivePlayerWithViewer,"getComponentByName":TDV.Tour.Script.getComponentByName,"setCameraSameSpotAsMedia":TDV.Tour.Script.setCameraSameSpotAsMedia,"getMediaByName":TDV.Tour.Script.getMediaByName,"registerKey":TDV.Tour.Script.registerKey,"_initTTSTooltips":TDV.Tour.Script._initTTSTooltips,"translate":TDV.Tour.Script.translate,"showPopupPanoramaOverlay":TDV.Tour.Script.showPopupPanoramaOverlay,"getCurrentPlayerWithMedia":TDV.Tour.Script.getCurrentPlayerWithMedia},"layout":"absolute","mobileMipmappingEnabled":false,"borderRadius":0,"scrollBarOpacity":0.5,"start":"this.init()","contentOpaque":false,"minHeight":20,"data":{"name":"Player520","defaultLocale":"en","locales":{"en":"locale/en.txt"},"textToSpeechConfig":{"volume":1,"speechOnTooltip":false,"speechOnQuizQuestion":false,"speechOnInfoWindow":false,"pitch":1,"stopBackgroundAudio":false,"rate":1}},"minWidth":20,"shadow":false,"desktopMipmappingEnabled":false,"borderSize":0};
    if (d['data'] == undefined)
        d['data'] = {};
    d['data']['translateObjs'] = c;
    d['data']['history'] = {};
    d['scripts']['createQuizConfig'] = createQuizConfig;
    TDV['PlayerAPI']['defineScript'](d);
}());
//# sourceMappingURL=http://localhost:9000/script_device_v2021.2.3.js.map
//Generated with v2021.2.3, Fri Aug 8 2025