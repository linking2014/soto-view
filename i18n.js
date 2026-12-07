(function () {
  const SUPPORTED = ["zh-Hans", "en", "ja", "ko"];
  const STORAGE_KEY = "soto-view-docs-lang";

  const TRANSLATIONS = {
    "zh-Hans": {
      "meta.supportTitle": "Soto View — 支持与帮助",
      "meta.privacyTitle": "Soto View — 隐私政策",
      "nav.support": "支持",
      "nav.privacy": "隐私政策",
      "lang.label": "语言",
      "footer.rights": "Copyright © 2026 Soto View. All rights reserved.",
      "footer.credits": "截图作品署名",
      "footer.contact": "联系支持",

      "support.badge": "macOS 原生看图应用",
      "support.title": "Soto View 支持与帮助",
      "support.lead": "轻量、原生、本地优先的 macOS 图片浏览与照片信息查看工具。以下是常见使用说明与反馈方式。",
      "support.quickStartTitle": "快速上手",
      "support.quickStart1": "通过「文件 → 打开文件夹…」选择一组图片，或直接将图片/文件夹拖入窗口，使用左右方向键或滚轮顺畅浏览。",
      "support.quickStart2": "双击图片可在适应窗口与 100% 实际大小之间切换；按 Command-I 打开照片信息面板，查看直方图、EXIF 拍摄参数与拍摄地点地图预览。",
      "support.quickStart3": "所有菜单快捷键均可在「设置 → 快捷键」中自定义；界面语言默认自动跟随 macOS 系统语言，也可在「设置 → 行为」中手动切换。",
      "support.permissionsTitle": "文件夹访问权限说明",
      "support.permissionsBody": "Soto View 运行在 macOS 应用沙盒内。从访达单独打开一张图片时，可浏览的范围取决于该目录的访问权限；若提示需要授权，只需点击“打开所在文件夹…”并确认一次，应用便会记住该目录（及其子目录）的访问权限，后续打开无需重复授权。",
      "support.rawTitle": "RAW 预览、编辑保存与导出",
      "support.raw1": "RAW 预览默认关闭，可在「显示 → 允许浏览 RAW 文件」或设置中开启；按 J 键可在相机内嵌预览与 RAW 显影之间切换。",
      "support.raw2": "旋转或翻转图片后，按 Command-S 保存修改（JPEG/HEIC 等优先无损更新 EXIF 方向，PNG/WebP 等自动重编码保存）；如需保留原文件，可使用「文件 → 导出…」（Shift-Command-S）另存为 JPEG、PNG、HEIC、WebP 或 TIFF。",
      "support.cacheTitle": "清除缓存与最近项目",
      "support.cacheBody": "你可以在「设置 → 行为 → 缩略图磁盘缓存」中一键清除本地缩略图缓存，也可以在「文件 → 打开最近使用 → 清除菜单」中清除最近打开记录。",
      "support.contactTitle": "联系支持与问题反馈",
      "support.contactLead": "如遇到异常或有功能建议，欢迎发邮件联系我们。反馈时附带以下信息能帮助我们更快定位问题：",
      "support.contactItem1": "macOS 版本与 Soto View 版本号（可在「关于」中查看）",
      "support.contactItem2": "涉及的图片格式（如 JPEG、HEIC、WebP、DNG、CR3 等）与打开方式",
      "support.contactItem3": "简要复现步骤（如附带示例图片，发送前请确认图片及 GPS 定位信息适合分享）",
      "support.contactButton": "发送支持邮件",

      "privacy.badge": "本地优先 · 无数据收集",
      "privacy.title": "Soto View 隐私政策",
      "privacy.lead": "Soto View 是一款完全运行在您 Mac 本地的图片浏览工具，不设账号系统，不含广告，也不收集或上传您的照片与使用数据。",
      "privacy.pill1Title": "不收集个人数据",
      "privacy.pill1Body": "无开发者服务器、无统计分析 SDK、无广告追踪。",
      "privacy.pill2Title": "照片完全本地处理",
      "privacy.pill2Body": "看图、直方图、EXIF 读取、实况文本与导出均在本地完成。",
      "privacy.pill3Title": "由你掌控数据",
      "privacy.pill3Body": "随时可在应用内清除缩略图缓存与最近使用记录。",
      "privacy.localTitle": "1. 本地读取与存储的数据",
      "privacy.localBody": "Soto View 仅在您的 Mac 上读取您主动打开的图片、文件夹及照片自带的元数据（如 EXIF、分辨率与色彩配置），并在本地保存您的偏好设置、最近打开项目、已授权目录书签以及缩略图磁盘缓存。这些数据始终留在您的设备中，不会上传给开发者或任何第三方。",
      "privacy.externalTitle": "2. 由您主动触发的系统与外部操作",
      "privacy.external1": "拍摄地点地图预览与跳转：当照片包含 GPS 坐标且您打开照片信息面板时，系统 MapKit 组件会加载该位置的地图预览；当您点击位置按钮或地图卡片时，应用会将照片中的经纬度交给 Apple 地图打开。",
      "privacy.external2": "打开方式、共享与隔空投送：当您通过「打开方式」、「共享…」或 AirDrop 分享图片时，您选定的目标应用或系统服务会获得相应图片文件。",
      "privacy.external3": "文件修改与删除：旋转或翻转图片后选择保存会更新原文件；执行重命名或移到废纸篓会对您选定的本地文件进行相应操作。",
      "privacy.controlTitle": "3. 数据清理与权限控制",
      "privacy.controlBody": "您可以在「设置 → 行为」中清除缩略图磁盘缓存，在「文件 → 打开最近使用 → 清除菜单」中清除最近项目，或通过 macOS「系统设置 → 隐私与安全性 → 文件与文件夹」随时管理或撤销目录访问权限。",
      "privacy.emailTitle": "4. 支持邮件",
      "privacy.emailBody": "当您主动通过外部邮件客户端向我们发送支持邮件时，我们会收到您的发件邮箱、邮件正文及您自行添加的附件，且仅用于回复咨询与排查问题。发送示例照片前，请确认其中不含您不愿分享的个人或位置信息。",
      "privacy.contactTitle": "5. 联系我们",
      "privacy.contactBody": "如对本隐私政策有任何疑问，请通过邮件联系：",
      "privacy.updated": "最后更新：2026 年 12 月"
    },

    "en": {
      "meta.supportTitle": "Soto View — Support",
      "meta.privacyTitle": "Soto View — Privacy Policy",
      "nav.support": "Support",
      "nav.privacy": "Privacy Policy",
      "lang.label": "Language",
      "footer.rights": "Copyright © 2026 Soto View. All rights reserved.",
      "footer.credits": "Screenshot artwork credits",
      "footer.contact": "Contact Support",

      "support.badge": "Native macOS Image Viewer",
      "support.title": "Soto View Support",
      "support.lead": "A fast, native, local-first image and EXIF viewer for macOS. Find quick tips, permission details, and how to reach us below.",
      "support.quickStartTitle": "Getting Started",
      "support.quickStart1": "Choose File → Open Folder… to browse a group of photos, or drop images and folders directly into the window. Navigate smoothly with the arrow keys, trackpad gestures, or scroll wheel.",
      "support.quickStart2": "Double-click an image to toggle between Fit to Window and 100% Actual Size. Press Command-I to open the Photo Info panel for color histograms, EXIF camera data, and embedded location map previews.",
      "support.quickStart3": "Customize keyboard shortcuts in Settings → Shortcuts. The interface language automatically matches macOS by default and can also be changed in Settings → Behavior.",
      "support.permissionsTitle": "Folder Access & Sandbox Permissions",
      "support.permissionsBody": "Soto View runs inside the macOS App Sandbox. When opening a single image from Finder, sibling browsing depends on folder access permissions. If prompted, click “Open Containing Folder…” once—Soto View remembers access for that folder (and its subfolders) automatically on future launches.",
      "support.rawTitle": "RAW Previews, Saving & Exporting",
      "support.raw1": "RAW browsing is optional and can be enabled via View → Allow Browsing RAW Files or in Settings. Press J to toggle between the embedded camera preview and developed RAW rendering.",
      "support.raw2": "After rotating or flipping a photo, press Command-S to save (lossless EXIF orientation update where supported, or pixel re-encoding for formats such as PNG/WebP). To keep the original untouched, use File → Export… (Shift-Command-S) to save as JPEG, PNG, HEIC, WebP, or TIFF.",
      "support.cacheTitle": "Clearing Cache & Recent Items",
      "support.cacheBody": "You can clear the local thumbnail disk cache anytime in Settings → Behavior → Thumbnail Disk Cache, and clear recent items from File → Open Recent → Clear Menu.",
      "support.contactTitle": "Contact Support",
      "support.contactLead": "Have a bug report or feature request? Send us an email with the following details so we can help quickly:",
      "support.contactItem1": "Your macOS version and Soto View version (found in About)",
      "support.contactItem2": "Image format(s) involved (e.g. JPEG, HEIC, WebP, DNG, CR3) and how the file was opened",
      "support.contactItem3": "Steps to reproduce (if attaching a sample image, please check that the photo and GPS metadata are safe to share)",
      "support.contactButton": "Email Support",

      "privacy.badge": "Local-First · Zero Data Collection",
      "privacy.title": "Soto View Privacy Policy",
      "privacy.lead": "Soto View runs locally on your Mac. It requires no account, contains no ads or analytics, and never uploads your photos or usage data.",
      "privacy.pill1Title": "No Data Collected",
      "privacy.pill1Body": "No developer servers, no analytics SDKs, no tracking or ad identifiers.",
      "privacy.pill2Title": "100% Local Processing",
      "privacy.pill2Body": "Viewing, histograms, EXIF inspection, Live Text, and exports all stay on your Mac.",
      "privacy.pill3Title": "Full User Control",
      "privacy.pill3Body": "Clear thumbnail caches, recent items, and folder permissions anytime.",
      "privacy.localTitle": "1. Data Read and Stored Locally",
      "privacy.localBody": "Soto View reads only the images, folders, and embedded photo metadata (such as EXIF, dimensions, and color profiles) that you choose to open on your Mac. Preferences, recent items, security-scoped folder bookmarks, and thumbnail caches are stored solely on your device and are never transmitted to the developer or third parties.",
      "privacy.externalTitle": "2. User-Initiated System & External Actions",
      "privacy.external1": "Location Map Preview & Apple Maps: When a photo contains GPS coordinates and you open Photo Info, Apple’s MapKit displays a map preview. Clicking the location button or map card hands those coordinates to Apple Maps.",
      "privacy.external2": "Open With, Share Sheet & AirDrop: When you use Open With, Share…, or AirDrop, the selected file is passed to the app or system service you choose.",
      "privacy.external3": "File Edits & Deletion: Saving a rotation or flip updates the original file; renaming or moving to Trash modifies or moves the selected local file.",
      "privacy.controlTitle": "3. Managing & Clearing Your Data",
      "privacy.controlBody": "You can clear the thumbnail disk cache in Settings → Behavior, clear recent items in File → Open Recent → Clear Menu, and manage or revoke folder permissions anytime in macOS System Settings → Privacy & Security → Files & Folders.",
      "privacy.emailTitle": "4. Support Emails",
      "privacy.emailBody": "If you choose to email us for support using your mail app, we receive your email address, message content, and any attachments you include solely to respond and troubleshoot your issue. Please review any photos or location metadata before attaching them.",
      "privacy.contactTitle": "5. Contact",
      "privacy.contactBody": "If you have questions about this Privacy Policy, please contact us at:",
      "privacy.updated": "Last updated: December 2026"
    },

    "ja": {
      "meta.supportTitle": "Soto View — サポート",
      "meta.privacyTitle": "Soto View — プライバシーポリシー",
      "nav.support": "サポート",
      "nav.privacy": "プライバシーポリシー",
      "lang.label": "言語",
      "footer.rights": "Copyright © 2026 Soto View. All rights reserved.",
      "footer.credits": "スクリーンショットの作品クレジット",
      "footer.contact": "サポートに連絡",

      "support.badge": "ネイティブ macOS 画像ビューア",
      "support.title": "Soto View サポート",
      "support.lead": "軽快でローカル完結のネイティブ macOS 画像・EXIF ビューア。基本的な使い方やお問い合わせ方法をご案内します。",
      "support.quickStartTitle": "はじめに",
      "support.quickStart1": "「ファイル → フォルダを開く…」から写真を選択するか、画像やフォルダをウインドウにドラッグ＆ドロップします。矢印キー、トラックパッド、スクロールホイールでスムーズに閲覧できます。",
      "support.quickStart2": "画像をダブルクリックするとウインドウに合わせる／100% 実際のサイズを切り替えられます。Command-I で写真情報パネルを開き、ヒストグラム、EXIF 情報、撮影場所のマッププレビューを確認できます。",
      "support.quickStart3": "ショートカットは「設定 → ショートカット」から自由にカスタマイズできます。表示言語はデフォルトで macOS に自動追従し、「設定 → 動作」から手動で切り替えることもできます。",
      "support.permissionsTitle": "フォルダへのアクセス権について",
      "support.permissionsBody": "Soto View は macOS のアプリサンドボックス内で動作します。Finder から単一の画像を開いた場合、同じフォルダ内の他画像を閲覧するにはフォルダのアクセス許可が必要です。案内が表示されたら「含まれるフォルダを開く…」を一度許可すると、次回以降も自動的に権限が保持されます。",
      "support.rawTitle": "RAW プレビュー・保存・書き出し",
      "support.raw1": "RAW ファイルの表示は「表示 → RAW ファイルの表示を許可」または設定から有効にできます。J キーでカメラ埋め込みプレビューと RAW 現像を切り替えられます。",
      "support.raw2": "回転や反転を行ったあと Command-S で保存できます（対応形式では EXIF 向き情報を無劣化更新、PNG/WebP 等では再エンコード保存）。元のファイルを残したい場合は「ファイル → 書き出す…」（Shift-Command-S）から JPEG / PNG / HEIC / WebP / TIFF 形式で書き出せます。",
      "support.cacheTitle": "キャッシュと履歴の消去",
      "support.cacheBody": "サムネイルのディスクキャッシュは「設定 → 動作 → サムネイルディスクキャッシュ」から、最近使った項目は「ファイル → 最近使った項目を開く → メニューを消去」からいつでも消去できます。",
      "support.contactTitle": "お問い合わせ",
      "support.contactLead": "不具合のご報告やご要望はメールにてご連絡ください。以下の情報を添えていただくと調査がスムーズです：",
      "support.contactItem1": "macOS のバージョンおよび Soto View のバージョン（「Soto View について」で確認可能）",
      "support.contactItem2": "対象の画像フォーマット（JPEG、HEIC、WebP、DNG、CR3 など）と開き方",
      "support.contactItem3": "再現手順（サンプル画像を添付される場合は、写真や位置情報を共有して問題ないか事前にご確認ください）",
      "support.contactButton": "サポートへメールを送る",

      "privacy.badge": "ローカル完結 · データ収集なし",
      "privacy.title": "Soto View プライバシーポリシー",
      "privacy.lead": "Soto View はお客様の Mac 上でローカルに動作します。アカウント登録や広告、解析機能はなく、写真や利用データを外部へ送信しません。",
      "privacy.pill1Title": "個人データを収集しません",
      "privacy.pill1Body": "開発者サーバー、解析 SDK、広告トラッキングは一切使用しません。",
      "privacy.pill2Title": "処理はすべて Mac 内で完結",
      "privacy.pill2Body": "閲覧、ヒストグラム、EXIF 解析、テキスト認識、書き出しはすべてローカル処理です。",
      "privacy.pill3Title": "管理はいつでも可能",
      "privacy.pill3Body": "キャッシュ、履歴、フォルダアクセス権限をいつでも消去・変更できます。",
      "privacy.localTitle": "1. ローカルで読み取り・保存されるデータ",
      "privacy.localBody": "Soto View は、お客様が Mac 上で開いた画像・フォルダおよび写真内のメタデータ（EXIF、解像度、カラープロファイル等）のみを読み取ります。設定、最近使った項目、許可済みフォルダのブックマーク、サムネイルキャッシュはすべてお客様のデバイス内にのみ保存され、開発者や第三者へ送信されることはありません。",
      "privacy.externalTitle": "2. お客様の操作によって実行されるシステム・外部連携",
      "privacy.external1": "撮影場所のマッププレビューと Apple マップ：写真に GPS 座標が含まれており写真情報を開いた場合、Apple の MapKit により地図プレビューが表示されます。場所ボタンやマップカードをクリックすると、緯度・経度が Apple マップに渡されます。",
      "privacy.external2": "このアプリケーションで開く・共有・AirDrop：共有機能や他アプリで開く機能を使用した場合、選択された画像ファイルが指定したアプリまたはシステムサービスに渡されます。",
      "privacy.external3": "ファイルの保存と削除：回転・反転後の保存は元ファイルを更新し、名称変更やゴミ箱への移動は選択したローカルファイルに対して実行されます。",
      "privacy.controlTitle": "3. データの消去と権限管理",
      "privacy.controlBody": "サムネイルキャッシュは「設定 → 動作」から、最近使った項目は「ファイル → 最近使った項目を開く → メニューを消去」から削除できます。フォルダのアクセス権限は macOS の「システム設定 → プライバシーとセキュリティ → ファイルおよびフォルダ」からいつでも管理できます。",
      "privacy.emailTitle": "4. サポートメール",
      "privacy.emailBody": "外部メールアプリからサポート宛にメールをお送りいただいた場合、送信元メールアドレス、本文、および添付ファイルはお問い合わせへの返信と問題調査の目的にのみ使用します。写真を添付される際は、個人情報や位置情報が含まれていないかご確認ください。",
      "privacy.contactTitle": "5. お問い合わせ先",
      "privacy.contactBody": "本プライバシーポリシーに関するお問い合わせは、以下のメールアドレスまでご連絡ください：",
      "privacy.updated": "最終更新：2026 年 12 月"
    },

    "ko": {
      "meta.supportTitle": "Soto View — 지원",
      "meta.privacyTitle": "Soto View — 개인정보 처리방침",
      "nav.support": "지원",
      "nav.privacy": "개인정보 처리방침",
      "lang.label": "언어",
      "footer.rights": "Copyright © 2026 Soto View. All rights reserved.",
      "footer.credits": "스크린샷 작품 출처",
      "footer.contact": "지원 문의",

      "support.badge": "네이티브 macOS 이미지 뷰어",
      "support.title": "Soto View 지원",
      "support.lead": "빠르고 로컬 우선으로 동작하는 네이티브 macOS 이미지 및 EXIF 뷰어입니다. 기본 사용법과 문의 방법을 안내합니다.",
      "support.quickStartTitle": "시작하기",
      "support.quickStart1": "「파일 → 폴더 열기…」로 여러 사진을 열거나 이미지/폴더를 윈도우에 드래그 앤 드롭하세요. 방향키, 트랙패드 제스처 또는 스크롤 휠로 부드럽게 탐색할 수 있습니다.",
      "support.quickStart2": "이미지를 이중 클릭하면 윈도우에 맞추기와 100% 실제 크기를 전환합니다. Command-I를 눌러 사진 정보 패널에서 색상 히스토그램, EXIF 촬영 정보 및 촬영 위치 지도 미리보기를 확인하세요.",
      "support.quickStart3": "「설정 → 단축키」에서 단축키를 자유롭게 변경할 수 있습니다. 인터페이스 언어는 기본적으로 macOS 시스템 언어를 자동으로 따르며, 「설정 → 동작」에서 직접 변경할 수도 있습니다.",
      "support.permissionsTitle": "폴더 접근 권한 안내",
      "support.permissionsBody": "Soto View는 macOS 앱 샌드박스 내에서 실행됩니다. Finder에서 단일 이미지를 열었을 때 같은 폴더의 다른 사진을 탐색하려면 폴더 접근 권한이 필요합니다. 안내가 표시되면 「상위 폴더 열기…」를 한 번 허용해 주세요. 이후에는 해당 폴더와 하위 폴더의 권한이 자동으로 유지됩니다.",
      "support.rawTitle": "RAW 미리보기, 저장 및 내보내기",
      "support.raw1": "RAW 파일 탐색은 「보기 → RAW 파일 보기 허용」 또는 설정에서 켤 수 있으며, J 키로 카메라 내장 미리보기와 RAW 현상 화면을 전환할 수 있습니다.",
      "support.raw2": "이미지를 회전하거나 뒤집은 뒤 Command-S로 저장할 수 있습니다(지원 포맷은 EXIF 방향 무손실 업데이트, PNG/WebP 등은 재인코딩 저장). 원본을 유지하려면 「파일 → 내보내기…」(Shift-Command-S)로 JPEG, PNG, HEIC, WebP 또는 TIFF로 저장하세요.",
      "support.cacheTitle": "캐시 및 최근 항목 지우기",
      "support.cacheBody": "「설정 → 동작 → 축소판 디스크 캐시」에서 로컬 축소판 캐시를 지울 수 있으며, 「파일 → 최근 사용 항목 열기 → 메뉴 지우기」에서 최근 항목을 삭제할 수 있습니다.",
      "support.contactTitle": "지원 문의 및 피드백",
      "support.contactLead": "오류 제보나 기능 제안이 있다면 아래 정보와 함께 이메일로 문의해 주세요:",
      "support.contactItem1": "macOS 버전 및 Soto View 버전(「Soto View에 관하여」에서 확인)",
      "support.contactItem2": "관련 이미지 포맷(예: JPEG, HEIC, WebP, DNG, CR3) 및 열기 방식",
      "support.contactItem3": "재현 방법(샘플 이미지를 첨부할 경우 사진과 GPS 위치 정보를 공유해도 괜찮은지 먼저 확인해 주세요)",
      "support.contactButton": "지원 이메일 보내기",

      "privacy.badge": "로컬 우선 · 데이터 수집 없음",
      "privacy.title": "Soto View 개인정보 처리방침",
      "privacy.lead": "Soto View는 사용자의 Mac에서 완전히 로컬로 동작합니다. 계정이 필요 없고 광고나 분석 도구가 없으며 사진이나 사용 데이터를 외부로 전송하지 않습니다.",
      "privacy.pill1Title": "개인 데이터 미수집",
      "privacy.pill1Body": "개발자 서버, 분석 SDK, 광고 추적 식별자를 사용하지 않습니다.",
      "privacy.pill2Title": "100% 로컬 처리",
      "privacy.pill2Body": "이미지 보기, 히스토그램, EXIF 읽기, 라이브 텍스트, 내보내기가 모두 Mac 내부에서 처리됩니다.",
      "privacy.pill3Title": "사용자 직접 제어",
      "privacy.pill3Body": "언제든지 축소판 캐시, 최근 항목 및 폴더 권한을 삭제하거나 관리할 수 있습니다.",
      "privacy.localTitle": "1. 로컬에서 읽고 저장하는 데이터",
      "privacy.localBody": "Soto View는 사용자가 Mac에서 직접 연 이미지, 폴더 및 사진 내 메타데이터(EXIF, 해상도, 색상 프로파일 등)만 읽습니다. 환경설정, 최근 항목, 보안 범위 폴더 북마크, 축소판 디스크 캐시는 사용자의 기기에만 저장되며 개발자나 제3자에게 전송되지 않습니다.",
      "privacy.externalTitle": "2. 사용자 요청에 따른 시스템 및 외부 동작",
      "privacy.external1": "촬영 위치 지도 미리보기 및 Apple 지도: 사진에 GPS 좌표가 포함되어 있고 사진 정보 패널을 열면 Apple MapKit이 지도 미리보기를 표시합니다. 위치 버튼이나 지도 카드를 클릭하면 해당 좌표가 Apple 지도로 전달됩니다.",
      "privacy.external2": "다음으로 열기, 공유 및 AirDrop: 「다음으로 열기」, 「공유…」 또는 AirDrop을 사용할 때 선택한 이미지 파일이 사용자가 지정한 앱이나 시스템 서비스로 전달됩니다.",
      "privacy.external3": "파일 수정 및 삭제: 회전 또는 뒤집기 후 저장하면 원본 파일이 업데이트되며, 이름 변경 또는 휴지통으로 이동은 선택한 로컬 파일에 적용됩니다.",
      "privacy.controlTitle": "3. 데이터 정리 및 권한 관리",
      "privacy.controlBody": "「설정 → 동작」에서 축소판 디스크 캐시를 지우고 「파일 → 최근 사용 항목 열기 → 메뉴 지우기」에서 최근 항목을 삭제할 수 있습니다. 폴더 접근 권한은 macOS 「시스템 설정 → 개인정보 보호 및 보안 → 파일 및 폴더」에서 언제든 관리하거나 철회할 수 있습니다.",
      "privacy.emailTitle": "4. 지원 이메일",
      "privacy.emailBody": "외부 메일 앱을 통해 지원 문의를 보내실 경우 발신자 이메일 주소, 본문 및 직접 첨부한 파일이 전달되며 이는 문의 답변과 문제 해결 목적으로만 사용됩니다. 사진을 첨부하기 전에 공유하고 싶지 않은 개인정보나 위치 정보가 포함되어 있지 않은지 확인해 주세요.",
      "privacy.contactTitle": "5. 문의처",
      "privacy.contactBody": "개인정보 처리방침에 대한 문의는 아래 이메일로 연락해 주세요:",
      "privacy.updated": "최종 업데이트: 2026년 12월"
    }
  };

  function normalizeLang(raw) {
    if (!raw) return null;
    const lower = String(raw).toLowerCase();
    if (lower.startsWith("zh")) return "zh-Hans";
    if (lower.startsWith("ja")) return "ja";
    if (lower.startsWith("ko")) return "ko";
    if (lower.startsWith("en")) return "en";
    return null;
  }

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = normalizeLang(params.get("lang"));
    if (fromQuery) return fromQuery;

    try {
      const saved = normalizeLang(localStorage.getItem(STORAGE_KEY));
      if (saved) return saved;
    } catch (_) {}

    const prefs = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language];
    for (const item of prefs) {
      const matched = normalizeLang(item);
      if (matched) return matched;
    }
    return "en";
  }

  function applyLanguage(lang, persist) {
    const resolved = SUPPORTED.includes(lang) ? lang : "en";
    const dict = TRANSLATIONS[resolved];
    document.documentElement.lang = resolved;

    const page = document.body.dataset.page || "support";
    const titleKey = page === "privacy" ? "meta.privacyTitle" : "meta.supportTitle";
    if (dict[titleKey]) document.title = dict[titleKey];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    const select = document.getElementById("lang-select");
    if (select && select.value !== resolved) {
      select.value = resolved;
    }
    if (select && dict["lang.label"]) {
      select.setAttribute("aria-label", dict["lang.label"]);
    }

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, resolved);
      } catch (_) {}
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    const initial = detectInitialLang();
    applyLanguage(initial, false);

    const select = document.getElementById("lang-select");
    if (select) {
      select.addEventListener("change", function (event) {
        applyLanguage(event.target.value, true);
      });
    }
  });
})();
