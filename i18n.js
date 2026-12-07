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

      "privacy.badge": "照片在本机处理",
      "privacy.title": "Soto View 隐私政策",
      "privacy.lead": "Soto View 在您的 Mac 上处理照片，无需注册 Soto View 账号。开发者不会通过 App 收集您的照片、拍摄坐标或使用记录。",
      "privacy.pill1Title": "不收集个人数据",
      "privacy.pill1Body": "无开发者服务器、无统计分析 SDK、无广告追踪。",
      "privacy.pill2Title": "照片完全本地处理",
      "privacy.pill2Body": "看图、直方图、EXIF 读取、实况文本与导出均在本地完成。",
      "privacy.pill3Title": "由你掌控数据",
      "privacy.pill3Body": "随时可在应用内清除缩略图缓存与最近使用记录。",
      "privacy.localTitle": "1. 本地读取与存储的数据",
      "privacy.localBody": "Soto View 读取您选择打开的图片、文件夹和照片元数据，例如 EXIF、尺寸与色彩配置。偏好设置、最近打开的项目、用于记住文件夹访问权限的书签和缩略图缓存保存在您的 Mac 上。",
      "privacy.externalTitle": "2. 由您主动触发的系统与外部操作",
      "privacy.external1": "打开带有 GPS 坐标的照片信息面板时，Apple 地图服务会使用照片中的坐标加载地图预览。点击地图卡片或位置按钮还会在 Apple 地图中打开该地点。",
      "privacy.external2": "打开方式、共享与隔空投送：当您通过「打开方式」、「共享…」或 AirDrop 分享图片时，您选定的目标应用或系统服务会获得相应图片文件。",
      "privacy.external3": "文件修改与删除：旋转或翻转图片后选择保存会更新原文件；执行重命名或移到废纸篓会对您选定的本地文件进行相应操作。",
      "privacy.purchaseBody": "7 天免费试用、Pro 一次性购买与恢复购买由 Apple 通过 StoreKit 处理。Soto View 在本机读取 Apple 验证的交易信息，包括购买日期和授权状态，用于计算试用期限和解锁 Pro。App 在本机缓存 Pro 状态与购买日期，并在钥匙串和本地偏好设置中记录最近一次试用时间校验的日期。开发者不会通过 App 收到这些记录或您的付款资料。",
      "privacy.controlTitle": "3. 数据清理与权限控制",
      "privacy.controlBody": "您可以在「设置 → 行为」中清除缩略图磁盘缓存，在「文件 → 打开最近使用 → 清除菜单」中清除最近项目，或通过 macOS「系统设置 → 隐私与安全性 → 文件与文件夹」随时管理或撤销目录访问权限。",
      "privacy.emailTitle": "4. 支持邮件",
      "privacy.emailBody": "如果您通过邮件联系支持，我们会收到发件邮箱、邮件正文和您添加的附件，仅用于回复咨询和排查问题。请在发送示例照片前检查其中的个人信息和拍摄位置。您可以随时回复原邮件，申请删除我们收到的邮件及附件。",
      "privacy.contactTitle": "5. 联系我们",
      "privacy.contactBody": "如对本隐私政策有任何疑问，请通过邮件联系：",
      "privacy.updated": "最后更新于 2026 年 12 月 8 日"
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

      "privacy.badge": "On-device photo processing",
      "privacy.title": "Soto View Privacy Policy",
      "privacy.lead": "Soto View processes photos on your Mac. You do not need a Soto View account. The developer does not collect your photos, their location coordinates, or your usage history through the app.",
      "privacy.pill1Title": "No Data Collected",
      "privacy.pill1Body": "No developer servers, no analytics SDKs, no tracking or ad identifiers.",
      "privacy.pill2Title": "100% Local Processing",
      "privacy.pill2Body": "Viewing, histograms, EXIF inspection, Live Text, and exports all stay on your Mac.",
      "privacy.pill3Title": "Full User Control",
      "privacy.pill3Body": "Clear thumbnail caches, recent items, and folder permissions anytime.",
      "privacy.localTitle": "1. Data Read and Stored Locally",
      "privacy.localBody": "Soto View reads the images and folders you choose to open, including photo metadata such as EXIF, dimensions, and color profiles. Your Mac stores your preferences, recent items, bookmarks for folders you have authorized, and cached thumbnails.",
      "privacy.externalTitle": "2. User-Initiated System & External Actions",
      "privacy.external1": "When you open Photo Info for a photo with GPS coordinates, Apple’s map service uses those coordinates to load the map preview. Clicking the map or location button opens the same place in Apple Maps.",
      "privacy.external2": "Open With, Share Sheet & AirDrop: When you use Open With, Share…, or AirDrop, the selected file is passed to the app or system service you choose.",
      "privacy.external3": "File Edits & Deletion: Saving a rotation or flip updates the original file; renaming or moving to Trash modifies or moves the selected local file.",
      "privacy.purchaseBody": "Apple handles the 7-day free trial, one-time Pro purchase, and purchase restoration through StoreKit. On your Mac, Soto View reads Apple-verified transaction details, including the purchase date and entitlement status, to calculate the trial period and unlock Pro. It caches Pro status and the purchase date locally and records the last trial time check in Keychain and local preferences. The developer does not receive these records or your payment details through the app.",
      "privacy.controlTitle": "3. Managing & Clearing Your Data",
      "privacy.controlBody": "You can clear the thumbnail disk cache in Settings → Behavior, clear recent items in File → Open Recent → Clear Menu, and manage or revoke folder permissions anytime in macOS System Settings → Privacy & Security → Files & Folders.",
      "privacy.emailTitle": "4. Support Emails",
      "privacy.emailBody": "If you email support, we receive your email address, message, and any attachments you send. We use them only to respond and troubleshoot. Before attaching a photo, check it for personal information and location metadata. You can reply to the original email at any time to request deletion of your support correspondence and attachments.",
      "privacy.contactTitle": "5. Contact",
      "privacy.contactBody": "If you have questions about this Privacy Policy, please contact us at:",
      "privacy.updated": "Last updated December 8, 2026"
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

      "privacy.badge": "写真は Mac 上で処理",
      "privacy.title": "Soto View プライバシーポリシー",
      "privacy.lead": "Soto View は Mac 上で写真を処理します。Soto View のアカウント登録は不要です。開発者がアプリを通じて写真、撮影地点の座標、利用履歴を収集することはありません。",
      "privacy.pill1Title": "個人データを収集しません",
      "privacy.pill1Body": "開発者サーバー、解析 SDK、広告トラッキングは一切使用しません。",
      "privacy.pill2Title": "処理はすべて Mac 内で完結",
      "privacy.pill2Body": "閲覧、ヒストグラム、EXIF 解析、テキスト認識、書き出しはすべてローカル処理です。",
      "privacy.pill3Title": "管理はいつでも可能",
      "privacy.pill3Body": "キャッシュ、履歴、フォルダアクセス権限をいつでも消去・変更できます。",
      "privacy.localTitle": "1. ローカルで読み取り・保存されるデータ",
      "privacy.localBody": "Soto View は、選択して開いた画像やフォルダと、EXIF、画像サイズ、カラープロファイルなどのメタデータを読み取ります。設定、最近開いた項目、アクセスを許可したフォルダのブックマーク、サムネイルのキャッシュは Mac 上に保存されます。",
      "privacy.externalTitle": "2. お客様の操作によって実行されるシステム・外部連携",
      "privacy.external1": "GPS 座標を含む写真の情報パネルを開くと、Apple の地図サービスが写真の座標を使って地図のプレビューを表示します。地図または位置ボタンをクリックすると、Apple マップでその場所が開きます。",
      "privacy.external2": "このアプリケーションで開く・共有・AirDrop：共有機能や他アプリで開く機能を使用した場合、選択された画像ファイルが指定したアプリまたはシステムサービスに渡されます。",
      "privacy.external3": "ファイルの保存と削除：回転・反転後の保存は元ファイルを更新し、名称変更やゴミ箱への移動は選択したローカルファイルに対して実行されます。",
      "privacy.purchaseBody": "7 日間の無料体験、Pro の買い切り購入、購入の復元は、Apple が StoreKit を通じて処理します。Soto View は Mac 上で購入日や利用資格など、Apple が検証した取引情報を読み取り、体験期間の計算と Pro の有効化に使います。Pro の状態と購入日は Mac に保存し、体験期間の計算に使う最終確認日時はキーチェーンとローカル設定に記録します。開発者がアプリを通じてこれらの記録やお支払い情報を受け取ることはありません。",
      "privacy.controlTitle": "3. データの消去と権限管理",
      "privacy.controlBody": "サムネイルキャッシュは「設定 → 動作」から、最近使った項目は「ファイル → 最近使った項目を開く → メニューを消去」から削除できます。フォルダのアクセス権限は macOS の「システム設定 → プライバシーとセキュリティ → ファイルおよびフォルダ」からいつでも管理できます。",
      "privacy.emailTitle": "4. サポートメール",
      "privacy.emailBody": "メールでお問い合わせいただくと、送信元のメールアドレス、本文、添付ファイルを受け取ります。これらは返信と問題の調査にのみ使用します。写真を添付する前に、個人情報や撮影位置が含まれていないかご確認ください。元のメールに返信することで、いつでもお問い合わせメールと添付ファイルの削除を依頼できます。",
      "privacy.contactTitle": "5. お問い合わせ先",
      "privacy.contactBody": "本プライバシーポリシーに関するお問い合わせは、以下のメールアドレスまでご連絡ください：",
      "privacy.updated": "最終更新日 2026年12月8日"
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

      "privacy.badge": "Mac에서 사진 처리",
      "privacy.title": "Soto View 개인정보 처리방침",
      "privacy.lead": "Soto View는 Mac에서 사진을 처리하며 회원 가입이 필요하지 않습니다. 개발자는 앱을 통해 사진, 촬영 위치 좌표 또는 사용 기록을 수집하지 않습니다.",
      "privacy.pill1Title": "개인 데이터 미수집",
      "privacy.pill1Body": "개발자 서버, 분석 SDK, 광고 추적 식별자를 사용하지 않습니다.",
      "privacy.pill2Title": "100% 로컬 처리",
      "privacy.pill2Body": "이미지 보기, 히스토그램, EXIF 읽기, 라이브 텍스트, 내보내기가 모두 Mac 내부에서 처리됩니다.",
      "privacy.pill3Title": "사용자 직접 제어",
      "privacy.pill3Body": "언제든지 축소판 캐시, 최근 항목 및 폴더 권한을 삭제하거나 관리할 수 있습니다.",
      "privacy.localTitle": "1. 로컬에서 읽고 저장하는 데이터",
      "privacy.localBody": "Soto View는 사용자가 선택한 이미지와 폴더를 열고 EXIF, 이미지 크기, 색상 프로파일 등의 메타데이터를 읽습니다. 설정, 최근에 연 항목, 접근을 허용한 폴더의 책갈피, 축소판 캐시는 Mac에 저장됩니다.",
      "privacy.externalTitle": "2. 사용자 요청에 따른 시스템 및 외부 동작",
      "privacy.external1": "GPS 좌표가 포함된 사진의 정보 패널을 열면 Apple 지도 서비스가 사진의 좌표를 사용해 지도 미리보기를 표시합니다. 지도나 위치 버튼을 클릭하면 Apple 지도에서 해당 장소가 열립니다.",
      "privacy.external2": "다음으로 열기, 공유 및 AirDrop: 「다음으로 열기」, 「공유…」 또는 AirDrop을 사용할 때 선택한 이미지 파일이 사용자가 지정한 앱이나 시스템 서비스로 전달됩니다.",
      "privacy.external3": "파일 수정 및 삭제: 회전 또는 뒤집기 후 저장하면 원본 파일이 업데이트되며, 이름 변경 또는 휴지통으로 이동은 선택한 로컬 파일에 적용됩니다.",
      "privacy.purchaseBody": "7일 무료 체험, Pro 일회성 구매 및 구매 복원은 Apple이 StoreKit을 통해 처리합니다. Soto View는 Mac에서 Apple이 검증한 구매 날짜와 이용 권한을 읽어 체험 기간을 계산하고 Pro 기능을 활성화합니다. Pro 이용 상태와 구매 날짜는 Mac에 저장하고, 체험 기간을 마지막으로 확인한 시각은 키체인과 로컬 설정에 기록합니다. 개발자는 앱을 통해 이 기록이나 결제 정보를 받지 않습니다.",
      "privacy.controlTitle": "3. 데이터 정리 및 권한 관리",
      "privacy.controlBody": "「설정 → 동작」에서 축소판 디스크 캐시를 지우고 「파일 → 최근 사용 항목 열기 → 메뉴 지우기」에서 최근 항목을 삭제할 수 있습니다. 폴더 접근 권한은 macOS 「시스템 설정 → 개인정보 보호 및 보안 → 파일 및 폴더」에서 언제든 관리하거나 철회할 수 있습니다.",
      "privacy.emailTitle": "4. 지원 이메일",
      "privacy.emailBody": "이메일로 문의하시면 보낸 사람의 이메일 주소, 본문 및 첨부 파일을 받습니다. 이 정보는 답변과 문제 해결에만 사용합니다. 사진을 첨부하기 전에 개인정보나 촬영 위치가 포함되어 있는지 확인해 주세요. 언제든지 기존 문의 메일에 회신하여 문의 메일과 첨부 파일의 삭제를 요청할 수 있습니다.",
      "privacy.contactTitle": "5. 문의처",
      "privacy.contactBody": "개인정보 처리방침에 대한 문의는 아래 이메일로 연락해 주세요:",
      "privacy.updated": "최종 업데이트 2026년 12월 8일"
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
