document.addEventListener('DOMContentLoaded', () => {
    
    // 오디오 정책 방어 및 소리 조절 (작업방해 방지)
    const coinAudio = new Audio('coin.mp3');
    coinAudio.volume = 0.3; // 기본 볼륨을 낮춰 부담스럽지 않게 설정
    let isMuted = false;

    // 사운드 토글 버튼 로직
    const btnSoundToggle = document.getElementById('btn-sound-toggle');
    if (btnSoundToggle) {
        btnSoundToggle.addEventListener('click', () => {
            isMuted = !isMuted;
            coinAudio.muted = isMuted;
            if(isMuted) {
                btnSoundToggle.innerHTML = '<i class="fa-solid fa-volume-xmark text-[10px]"></i>';
                btnSoundToggle.classList.replace('text-yellow-400', 'text-gray-500');
            } else {
                btnSoundToggle.innerHTML = '<i class="fa-solid fa-volume-high text-[10px]"></i>';
                btnSoundToggle.classList.replace('text-gray-500', 'text-yellow-400');
            }
        });
    }

    // 크롬 확장프로그램 충돌 방어
    try {
        if (typeof chrome !== 'undefined' && chrome.action && chrome.action.onClicked) {
            chrome.action.onClicked.addListener(() => {});
        }
    } catch(e) {}

    // --- 1. 다국어 데이터 (11개국 완벽 지원) ---
    const tData = {
        'ko': {
            'title': '청소생각 Pro Converter', 'subtitle': 'SMART IMAGE PROCESSOR', 'coffee': '밤샘개발자 커피수혈', 'stats_label': '오늘의 성과:',
            'banner_title': '청소생각', 'banner_desc': '보이는 청소를 넘어,<br>머무는 공기까지 설계합니다.',
            'drop_title': '여기에 파일 드래그', 'btn_file': '파일 선택',
            'editor_main': '스마트 사진 편집 (지우기/자르기/로고)',
            'opt_title': '기본 저장 옵션', 'opt_zip': 'ZIP 압축 저장', 'opt_resize': '가로 1000px 리사이즈',
            'opt_format_title': '저장 포맷 선택 (1개 필수)', 'opt_format_png': '(영상 편집용 / 최고 화질 / 투명 배경)', 'opt_format_jpeg': '(표준 화질 / 오류 없음)', 'opt_format_webp': '(웹·블로그 업로드용 / 용량 최소화)',
            'btn_open_editor': '편집기 열기 및 설정',
            'tab_auto': '자동 번호', 'tab_manual': '엑셀 복붙', 'tab_replace': '단어 교체',
            'btn_apply_auto': '번호 일괄 적용', 'btn_apply_manual': '순서대로 덮어쓰기', 'btn_apply_replace': '단어 교체 실행',
            // 추가된 입력창 배경글씨 번역
            'ph_auto_prefix': '접두어 (예: 챕터4_)', 'ph_auto_suffix': '뒤에 붙일 단어 (선택사항)',
            'ph_replace_find': '찾을 단어 (기존 이름에서)', 'ph_replace_with': '바꿀 단어 (비워두면 삭제됨)',
            'list_title': '변환 대기 목록', 'btn_clear': '목록 비우기',
            'btn_process_empty': '파일을 추가해주세요', 'btn_process_ready': '개 일괄 변환 시작',
            'guide_title': '청소생각 Pro 완벽 사용 가이드',
            'guide_1': '<strong>파일 추가:</strong> 좌측 영역에 파일을 드래그하세요.',
            'guide_2': '<strong>이름 변경:</strong> 핸들을 끌거나 엑셀 복붙 기능을 사용하세요.',
            'guide_3': '<strong>사진 편집:</strong> 편집기를 열어 워터마크를 완벽히 지우거나 내 로고를 넣으세요.',
            'modal_title': '스마트 사진 편집기 (일괄 적용)', 'modal_mode_title': '적용할 기능 탭 선택',
            'modal_mode_none': '효과 적용 안 함 (초기화)', 'modal_mode_crop': '1. 전체 테두리 자르기',
            'modal_mode_erase': '2. 워터마크 지우기', 'modal_mode_watermark': '3. 내 로고 넣기',
            'modal_apply': '이 설정으로 모두 저장', 'compare_btn': '원본 비교 (누르고 계세요)',
            'modal_crop_label': '절삭 비율 (%)', 'modal_erase_desc': '지울 부분을 <strong>드래그</strong>하세요. 자연스러운 결과를 위해 아래 수치를 조절하세요.',
            'modal_erase_mosaic': '파괴 강도 (모자이크 크기)', 'modal_erase_blur': '스며들기 강도 (블렌딩)', 'modal_erase_reset': '영역 다시 지정',
            'modal_watermark_upload': '로고 이미지 (PNG 권장)', 'modal_watermark_size': '로고 크기 조절', 'modal_watermark_opacity': '로고 투명도 (자연스럽게)',
            'modal_placeholder': '이미지를 추가해주세요.',
            'msg_added': '개의 파일이 추가되었습니다.', 'msg_cleared': '목록이 비워졌습니다.', 'msg_done': '성공적으로 처리되었습니다! 🎉'
        },
        'en': {
            'title': 'CleanThink Pro', 'subtitle': 'SMART IMAGE PROCESSOR', 'coffee': 'Buy me a coffee', 'stats_label': 'Files Today:',
            'banner_title': 'CleanThink', 'banner_desc': 'Beyond visible cleaning,<br>we design the air you breathe.',
            'drop_title': 'Drag Files Here', 'btn_file': 'Select Files',
            'editor_main': 'Smart Photo Editor',
            'opt_title': 'Save Options', 'opt_zip': 'Save as ZIP', 'opt_resize': 'Resize to 1000px',
            'opt_format_title': 'Select Save Format (Required)', 'opt_format_png': '(Video editing / Best quality / Transparent bg)', 'opt_format_jpeg': '(Standard quality / High compatibility)', 'opt_format_webp': '(Web/Blog / Smallest size)',
            'btn_open_editor': 'Open Editor Settings',
            'tab_auto': 'Auto Number', 'tab_manual': 'Paste Names', 'tab_replace': 'Replace Word',
            'btn_apply_auto': 'Apply Numbers', 'btn_apply_manual': 'Overwrite Names', 'btn_apply_replace': 'Replace Words',
            'ph_auto_prefix': 'Prefix (e.g., Chap4_)', 'ph_auto_suffix': 'Suffix (Optional)',
            'ph_replace_find': 'Find word (in name)', 'ph_replace_with': 'Replace with (blank to delete)',
            'list_title': 'Pending List', 'btn_clear': 'Clear All',
            'btn_process_empty': 'Please add files', 'btn_process_ready': ' Files Ready',
            'guide_title': 'Pro User Guide',
            'guide_1': '<strong>Add:</strong> Drag and drop files.',
            'guide_2': '<strong>Rename:</strong> Use paste tab or auto number.',
            'guide_3': '<strong>Edit:</strong> Open Editor to erase or add logo.',
            'modal_title': 'Smart Photo Editor', 'modal_mode_title': 'Select Mode',
            'modal_mode_none': 'Reset All Effects', 'modal_mode_crop': '1. Crop Borders',
            'modal_mode_erase': '2. Smart Erase', 'modal_mode_watermark': '3. Add My Logo',
            'modal_apply': 'Save & Apply to All', 'compare_btn': 'Hold to Compare',
            'modal_crop_label': 'Crop Ratio (%)', 'modal_erase_desc': 'Drag over the watermark to erase it. Adjust sliders for a natural look.',
            'modal_erase_mosaic': 'Destruction Strength', 'modal_erase_blur': 'Blend Strength', 'modal_erase_reset': 'Reset Area',
            'modal_watermark_upload': 'Upload Logo (PNG)', 'modal_watermark_size': 'Logo Size', 'modal_watermark_opacity': 'Logo Opacity',
            'modal_placeholder': 'Please add an image.',
            'msg_added': ' files added.', 'msg_cleared': 'List cleared.', 'msg_done': 'Successfully applied! 🎉'
        },
        'zh': {
            'title': 'CleanThink Pro', 'subtitle': '智能图像处理器', 'coffee': '请我喝杯咖啡', 'stats_label': '今天转换的文件:',
            'banner_title': 'CleanThink', 'banner_desc': '超越视觉的清洁，<br>为您设计呼吸的空气。',
            'drop_title': '拖放文件到这里', 'btn_file': '选择文件',
            'editor_main': '智能照片编辑器',
            'opt_title': '保存选项', 'opt_zip': '保存为 ZIP', 'opt_resize': '调整宽度至 1000px',
            'opt_format_title': '选择保存格式 (必选1个)', 'opt_format_png': '(视频剪辑用 / 最高画质 / 透明背景)', 'opt_format_jpeg': '(标准画质 / 兼容性高)', 'opt_format_webp': '(网页博客用 / 最小体积)',
            'btn_open_editor': '打开编辑器设置',
            'tab_auto': '自动编号', 'tab_manual': '粘贴名称', 'tab_replace': '替换单词',
            'btn_apply_auto': '应用编号', 'btn_apply_manual': '按顺序覆盖', 'btn_apply_replace': '执行替换',
            'ph_auto_prefix': '前缀 (例：第4章_)', 'ph_auto_suffix': '后缀 (可选)',
            'ph_replace_find': '查找词 (原名中)', 'ph_replace_with': '替换为 (留空则删除)',
            'list_title': '待处理列表', 'btn_clear': '清空列表',
            'btn_process_empty': '请添加文件', 'btn_process_ready': ' 个文件准备就绪',
            'guide_title': '使用指南',
            'guide_1': '<strong>添加:</strong> 拖放文件。',
            'guide_2': '<strong>重命名:</strong> 使用粘贴功能或自动编号。',
            'guide_3': '<strong>编辑:</strong> 打开编辑器以擦除水印或添加徽标。',
            'modal_title': '智能照片编辑器', 'modal_mode_title': '选择功能',
            'modal_mode_none': '无效果 (重置)', 'modal_mode_crop': '1. 裁剪边缘',
            'modal_mode_erase': '2. 智能擦除', 'modal_mode_watermark': '3. 添加我的徽标',
            'modal_apply': '保存并应用到所有', 'compare_btn': '按住比较原图',
            'modal_crop_label': '裁剪比例 (%)', 'modal_erase_desc': '在水印上拖动以擦除。调整下方滑块以获得自然效果。',
            'modal_erase_mosaic': '马赛克强度', 'modal_erase_blur': '混合强度', 'modal_erase_reset': '重新选择区域',
            'modal_watermark_upload': '上传徽标 (PNG)', 'modal_watermark_size': '徽标大小', 'modal_watermark_opacity': '徽标透明度',
            'modal_placeholder': '请添加图片。',
            'msg_added': ' 个文件已添加。', 'msg_cleared': '列表已清空。', 'msg_done': '处理成功！🎉'
        },
        'es': {
            'title': 'CleanThink Pro', 'subtitle': 'PROCESADOR DE IMAGEN', 'coffee': 'Invítame un café', 'stats_label': 'Archivos hoy:',
            'banner_title': 'CleanThink', 'banner_desc': 'Más allá de la limpieza visible,<br>diseñamos el aire que respiras.',
            'drop_title': 'Arrastra archivos aquí', 'btn_file': 'Seleccionar archivos',
            'editor_main': 'Editor de Fotos Inteligente',
            'opt_title': 'Opciones de guardado', 'opt_zip': 'Guardar como ZIP', 'opt_resize': 'Redimensionar a 1000px',
            'opt_format_title': 'Formato de guardado (1 Obligatorio)', 'opt_format_png': '(Edición video / Mejor calidad / Fondo transparente)', 'opt_format_jpeg': '(Calidad estándar / Alta compatibilidad)', 'opt_format_webp': '(Web y Blogs / Tamaño mínimo)',
            'btn_open_editor': 'Abrir ajustes del editor',
            'tab_auto': 'Autonumeración', 'tab_manual': 'Pegar Nombres', 'tab_replace': 'Reemplazar Palabra',
            'btn_apply_auto': 'Aplicar Números', 'btn_apply_manual': 'Sobrescribir Nombres', 'btn_apply_replace': 'Reemplazar Palabras',
            'ph_auto_prefix': 'Prefijo (ej. Cap4_)', 'ph_auto_suffix': 'Sufijo (Opcional)',
            'ph_replace_find': 'Buscar palabra', 'ph_replace_with': 'Reemplazar por (vacío para borrar)',
            'list_title': 'Lista Pendiente', 'btn_clear': 'Borrar Todo',
            'btn_process_empty': 'Agrega archivos', 'btn_process_ready': ' archivos listos',
            'guide_title': 'Guía de Usuario',
            'guide_1': '<strong>Añadir:</strong> Arrastra y suelta archivos.',
            'guide_2': '<strong>Renommer:</strong> Usa la pestaña de pegar nombres.',
            'guide_3': '<strong>Editar:</strong> Abre el editor para borrar marcas o añadir logo.',
            'modal_title': 'Editor de Fotos', 'modal_mode_title': 'Seleccionar Modo',
            'modal_mode_none': 'Restablecer', 'modal_mode_crop': '1. Recortar Bordes',
            'modal_mode_erase': '2. Borrado Inteligente', 'modal_mode_watermark': '3. Añadir Logo',
            'modal_apply': 'Aplicar a Todo', 'compare_btn': 'Mantén para comparar',
            'modal_crop_label': 'Proporción de Recorte (%)', 'modal_erase_desc': 'Arrastra sobre la marca de agua para borrarla. Ajusta para un aspecto natural.',
            'modal_erase_mosaic': 'Fuerza de Destrucción', 'modal_erase_blur': 'Fuerza de Mezcla', 'modal_erase_reset': 'Restablecer Área',
            'modal_watermark_upload': 'Subir Logo (PNG)', 'modal_watermark_size': 'Tamaño', 'modal_watermark_opacity': 'Opacidad',
            'modal_placeholder': 'Por favor, añade una imagen.',
            'msg_added': ' archivos añadidos.', 'msg_cleared': 'Lista borrada.', 'msg_done': '¡Éxito! 🎉'
        },
        'ar': {
            'title': 'محول CleanThink Pro', 'subtitle': 'المعالج الذكي للصور', 'coffee': 'ادعمني بقهوة', 'stats_label': 'الملفات اليوم:',
            'banner_title': 'CleanThink', 'banner_desc': 'أبعد من النظافة المرئية،<br>نحن نصمم الهواء الذي تتنفسه.',
            'drop_title': 'اسحب وأفلت الملفات هنا', 'btn_file': 'اختر الملفات',
            'editor_main': 'محرر الصور الذكي',
            'opt_title': 'خيارات الحفظ', 'opt_zip': 'حفظ كملف ZIP', 'opt_resize': 'تغيير الحجم إلى 1000px',
            'opt_format_title': 'اختر تنسيق الحفظ (مطلوب 1)', 'opt_format_png': '(لتحرير الفيديو / أفضل جودة / خلفية شفافة)', 'opt_format_jpeg': '(جودة قياسية / توافق عالي)', 'opt_format_webp': '(للويب والمدونات / أصغر حجم)',
            'btn_open_editor': 'إعدادات المحرر',
            'tab_auto': 'ترقيم تلقائي', 'tab_manual': 'لصق الأسماء', 'tab_replace': 'استبدال كلمة',
            'btn_apply_auto': 'تطبيق الأرقام', 'btn_apply_manual': 'الكتابة فوق الأسماء', 'btn_apply_replace': 'استبدال الكلمات',
            'ph_auto_prefix': 'بادئة (مثل: الفصل4_)', 'ph_auto_suffix': 'لاحقة (اختياري)',
            'ph_replace_find': 'ابحث عن كلمة', 'ph_replace_with': 'استبدل بـ (اتركه فارغا للحذف)',
            'list_title': 'قائمة الانتظار', 'btn_clear': 'مسح الكل',
            'btn_process_empty': 'الرجاء إضافة ملفات', 'btn_process_ready': ' ملفات جاهزة',
            'guide_title': 'دليل الاستخدام',
            'guide_1': '<strong>إضافة:</strong> اسحب وأفلت الملفات.',
            'guide_2': '<strong>إعادة تسمية:</strong> استخدم علامة التبويب للصق الأسماء.',
            'guide_3': '<strong>تعديل:</strong> افتح المحرر لمسح العلامة المائية أو إضافة شعار.',
            'modal_title': 'محرر الصور', 'modal_mode_title': 'اختر الوضع',
            'modal_mode_none': 'إعادة ضبط', 'modal_mode_crop': '1. قص الحواف',
            'modal_mode_erase': '2. المسح الذكي', 'modal_mode_watermark': '3. إضافة شعار',
            'modal_apply': 'تطبيق على الكل', 'compare_btn': 'اضغط للمقارنة',
            'modal_crop_label': 'نسبة القص (%)', 'modal_erase_desc': 'اسحب فوق العلامة لمسحها.',
            'modal_erase_mosaic': 'قوة التدمير', 'modal_erase_blur': 'قوة المزج', 'modal_erase_reset': 'إعادة تعيين المنطقة',
            'modal_watermark_upload': 'رفع شعار (PNG)', 'modal_watermark_size': 'حجم الشعار', 'modal_watermark_opacity': 'شفافية الشعار',
            'modal_placeholder': 'الرجاء إضافة صورة.',
            'msg_added': ' ملفات مضافة.', 'msg_cleared': 'تم المسح.', 'msg_done': 'نجاح! 🎉'
        },
        'ru': {
            'title': 'CleanThink Pro Конвертер', 'subtitle': 'УМНЫЙ ПРОЦЕССОР', 'coffee': 'Угостить кофе', 'stats_label': 'Файлов сегодня:',
            'banner_title': 'CleanThink', 'banner_desc': 'Больше, чем просто чистота.<br>Мы создаем воздух, которым вы дышите.',
            'drop_title': 'Перетащите файлы сюда', 'btn_file': 'Выбрать файлы',
            'editor_main': 'Умный фоторедактор',
            'opt_title': 'Настройки сохранения', 'opt_zip': 'Сохранить как ZIP', 'opt_resize': 'Ширина 1000px',
            'opt_format_title': 'Формат сохранения (обязательно 1)', 'opt_format_png': '(Монтаж видео / Лучшее качество / Прозрачный фон)', 'opt_format_jpeg': '(Стандартное качество / Без ошибок)', 'opt_format_webp': '(Для веб и блогов / Мин. размер)',
            'btn_open_editor': 'Настройки редактора',
            'tab_auto': 'Автонумерация', 'tab_manual': 'Вставить имена', 'tab_replace': 'Заменить слово',
            'btn_apply_auto': 'Применить номера', 'btn_apply_manual': 'Перезаписать имена', 'btn_apply_replace': 'Заменить',
            'ph_auto_prefix': 'Префикс (напр. Глава4_)', 'ph_auto_suffix': 'Суффикс (необязательно)',
            'ph_replace_find': 'Найти слово', 'ph_replace_with': 'Заменить на (пусто для удаления)',
            'list_title': 'Очередь', 'btn_clear': 'Очистить все',
            'btn_process_empty': 'Добавьте файлы', 'btn_process_ready': ' файлов готово',
            'guide_title': 'Руководство',
            'guide_1': '<strong>Добавить:</strong> Перетащите файлы.',
            'guide_2': '<strong>Переименовать:</strong> Используйте вставку.',
            'guide_3': '<strong>Редактировать:</strong> Удалите водяной знак или добавьте лого.',
            'modal_title': 'Фоторедактор', 'modal_mode_title': 'Режим',
            'modal_mode_none': 'Сбросить', 'modal_mode_crop': '1. Обрезать края',
            'modal_mode_erase': '2. Умное удаление', 'modal_mode_watermark': '3. Мой логотип',
            'modal_apply': 'Применить ко всем', 'compare_btn': 'Сравнить',
            'modal_crop_label': 'Обрезать (%)', 'modal_erase_desc': 'Выделите водяной знак для удаления.',
            'modal_erase_mosaic': 'Сила разрушения', 'modal_erase_blur': 'Смешивание', 'modal_erase_reset': 'Сбросить область',
            'modal_watermark_upload': 'Загрузить лого (PNG)', 'modal_watermark_size': 'Размер', 'modal_watermark_opacity': 'Прозрачность',
            'modal_placeholder': 'Добавьте изображение.',
            'msg_added': ' файлов добавлено.', 'msg_cleared': 'Очищено.', 'msg_done': 'Успешно! 🎉'
        },
        'ja': {
            'title': 'CleanThink Pro コンバーター', 'subtitle': 'スマート画像プロセッサ', 'coffee': 'コーヒーをおごる', 'stats_label': '今日の完了:',
            'banner_title': 'CleanThink', 'banner_desc': '目に見える清潔さを超えて、<br>呼吸する空気をデザインします。',
            'drop_title': 'ここにファイルをドロップ', 'btn_file': 'ファイルを選択',
            'editor_main': 'スマート写真エディタ',
            'opt_title': '保存オプション', 'opt_zip': 'ZIPで保存', 'opt_resize': '1000pxにリサイズ',
            'opt_format_title': '保存フォーマット (1つ必須)', 'opt_format_png': '(動画編集用 / 最高画質 / 透過背景)', 'opt_format_jpeg': '(標準画質 / 高互換性)', 'opt_format_webp': '(Web・ブログ用 / 最小サイズ)',
            'btn_open_editor': 'エディタ設定',
            'tab_auto': '自動番号付け', 'tab_manual': '名前を貼り付け', 'tab_replace': '単語を置換',
            'btn_apply_auto': '番号を適用', 'btn_apply_manual': '名前を上書き', 'btn_apply_replace': '置換を実行',
            'ph_auto_prefix': '接頭辞 (例: 第4章_)', 'ph_auto_suffix': '接尾辞 (任意)',
            'ph_replace_find': '検索する単語', 'ph_replace_with': '置換する単語 (空欄で削除)',
            'list_title': '待機リスト', 'btn_clear': 'すべてクリア',
            'btn_process_empty': 'ファイルを追加してください', 'btn_process_ready': ' 個準備完了',
            'guide_title': 'ユーザーガイド',
            'guide_1': '<strong>追加:</strong> ファイルをドロップ。',
            'guide_2': '<strong>名前変更:</strong> 貼り付け機能を使用。',
            'guide_3': '<strong>編集:</strong> 透かし消去やロゴ追加。',
            'modal_title': '写真エディタ', 'modal_mode_title': 'モード',
            'modal_mode_none': 'リセット', 'modal_mode_crop': '1. 余白をトリミング',
            'modal_mode_erase': '2. スマート消去', 'modal_mode_watermark': '3. ロゴを追加',
            'modal_apply': 'すべてに適用', 'compare_btn': '長押しで比較',
            'modal_crop_label': 'トリミング (%)', 'modal_erase_desc': '透かしの上をドラッグして消去します。',
            'modal_erase_mosaic': 'モザイク強度', 'modal_erase_blur': 'ブレンド強度', 'modal_erase_reset': 'エリアをリセット',
            'modal_watermark_upload': 'ロゴをアップロード', 'modal_watermark_size': 'サイズ', 'modal_watermark_opacity': '不透明度',
            'modal_placeholder': '画像を追加してください。',
            'msg_added': ' 個追加されました。', 'msg_cleared': 'クリアしました。', 'msg_done': '完了！ 🎉'
        },
        'fr': {
            'title': 'CleanThink Pro', 'subtitle': 'PROCESSEUR D\'IMAGE', 'coffee': 'Offrez-moi un café', 'stats_label': 'Fichiers aujourd\'hui:',
            'banner_title': 'CleanThink', 'banner_desc': 'Au-delà du nettoyage visible,<br>nous concevons l\'air que vous respirez.',
            'drop_title': 'Glisser et déposer des fichiers', 'btn_file': 'Sélectionner des fichiers',
            'editor_main': 'Éditeur de photos intelligent',
            'opt_title': 'Options', 'opt_zip': 'Enregistrer en ZIP', 'opt_resize': 'Redimensionner (1000px)',
            'opt_format_title': 'Format d\'enregistrement (1 Requis)', 'opt_format_png': '(Montage vidéo / Meilleure qualité / Fond transparent)', 'opt_format_jpeg': '(Qualité standard / Haute compatibilité)', 'opt_format_webp': '(Web et Blogs / Taille minimale)',
            'btn_open_editor': 'Paramètres de l\'éditeur',
            'tab_auto': 'Numéro auto', 'tab_manual': 'Coller les noms', 'tab_replace': 'Remplacer le mot',
            'btn_apply_auto': 'Appliquer numéros', 'btn_apply_manual': 'Écraser les noms', 'btn_apply_replace': 'Remplacer',
            'ph_auto_prefix': 'Préfixe (ex: Chap4_)', 'ph_auto_suffix': 'Suffixe (Optionnel)',
            'ph_replace_find': 'Trouver le mot', 'ph_replace_with': 'Remplacer par (vide pour supprimer)',
            'list_title': 'Liste d\'attente', 'btn_clear': 'Tout effacer',
            'btn_process_empty': 'Ajoutez des fichiers', 'btn_process_ready': ' fichiers prêts',
            'guide_title': 'Guide de l\'utilisateur',
            'guide_1': '<strong>Ajouter:</strong> Glissez des fichiers.',
            'guide_2': '<strong>Renommer:</strong> Utilisez le collage.',
            'guide_3': '<strong>Éditer:</strong> Effacez le filigrane ou ajoutez un logo.',
            'modal_title': 'Éditeur de photos', 'modal_mode_title': 'Mode',
            'modal_mode_none': 'Réinitialiser', 'modal_mode_crop': '1. Rogner',
            'modal_mode_erase': '2. Effacement intelligent', 'modal_mode_watermark': '3. Ajouter logo',
            'modal_apply': 'Appliquer à tous', 'compare_btn': 'Comparer',
            'modal_crop_label': 'Ratio (%)', 'modal_erase_desc': 'Glissez sur le filigrane pour l\'effacer.',
            'modal_erase_mosaic': 'Destruction', 'modal_erase_blur': 'Mélange', 'modal_erase_reset': 'Réinitialiser zone',
            'modal_watermark_upload': 'Uploader logo (PNG)', 'modal_watermark_size': 'Taille', 'modal_watermark_opacity': 'Opacité',
            'modal_placeholder': 'Ajoutez une image.',
            'msg_added': ' fichiers ajoutés.', 'msg_cleared': 'Liste effacée.', 'msg_done': 'Succès! 🎉'
        },
        'pt': {
            'title': 'Conversor CleanThink Pro', 'subtitle': 'PROCESSADOR INTELIGENTE', 'coffee': 'Pague-me um café', 'stats_label': 'Arquivos hoje:',
            'banner_title': 'CleanThink', 'banner_desc': 'Além da limpeza visível,<br>projetamos o ar que você respira.',
            'drop_title': 'Arraste os arquivos aqui', 'btn_file': 'Selecionar arquivos',
            'editor_main': 'Editor de Fotos',
            'opt_title': 'Opções de salvamento', 'opt_zip': 'Salvar como ZIP', 'opt_resize': 'Redimensionar 1000px',
            'opt_format_title': 'Formato de Salvar (1 Obrigatório)', 'opt_format_png': '(Edição de vídeo / Melhor qualidade / Fundo transparente)', 'opt_format_jpeg': '(Qualidade padrão / Alta compatibilidade)', 'opt_format_webp': '(Web e Blogs / Tamanho mínimo)',
            'btn_open_editor': 'Abrir Editor',
            'tab_auto': 'Numeração Auto', 'tab_manual': 'Colar Nomes', 'tab_replace': 'Substituir Palavra',
            'btn_apply_auto': 'Aplicar Números', 'btn_apply_manual': 'Sobrescrever', 'btn_apply_replace': 'Substituir',
            'ph_auto_prefix': 'Prefixo (ex: Cap4_)', 'ph_auto_suffix': 'Sufixo (Opcional)',
            'ph_replace_find': 'Buscar palavra', 'ph_replace_with': 'Substituir por (vazio para apagar)',
            'list_title': 'Lista Pendiente', 'btn_clear': 'Limpar Tudo',
            'btn_process_empty': 'Adicione arquivos', 'btn_process_ready': ' arquivos prontos',
            'guide_title': 'Guia do Usuário',
            'guide_1': '<strong>Adicionar:</strong> Arraste e solte.',
            'guide_2': '<strong>Renomear:</strong> Cole os nomes.',
            'guide_3': '<strong>Editar:</strong> Apague marcas ou adicione logo.',
            'modal_title': 'Editor Inteligente', 'modal_mode_title': 'Modo',
            'modal_mode_none': 'Resetar', 'modal_mode_crop': '1. Cortar Bordas',
            'modal_mode_erase': '2. Apagar Inteligente', 'modal_mode_watermark': '3. Adicionar Logo',
            'modal_apply': 'Aplicar a Todos', 'compare_btn': 'Segure para comparar',
            'modal_crop_label': 'Proporção (%)', 'modal_erase_desc': 'Arraste sobre a marca d\'água para apagar.',
            'modal_erase_mosaic': 'Força', 'modal_erase_blur': 'Mistura', 'modal_erase_reset': 'Resetar Área',
            'modal_watermark_upload': 'Upload Logo (PNG)', 'modal_watermark_size': 'Tamanho', 'modal_watermark_opacity': 'Opacidade',
            'modal_placeholder': 'Adicione uma imagem.',
            'msg_added': ' arquivos adicionados.', 'msg_cleared': 'Limpo.', 'msg_done': 'Sucesso! 🎉'
        },
        'hi': {
            'title': 'CleanThink Pro कनवर्टर', 'subtitle': 'स्मार्ट इमेज प्रोसेसर', 'coffee': 'मुझे एक कॉफी पिलाएं', 'stats_label': 'आज की फाइलें:',
            'banner_title': 'CleanThink', 'banner_desc': 'दिखने वाली सफाई से परे,<br>हम आपकी हवा को डिजाइन करते हैं।',
            'drop_title': 'यहां फाइलें छोड़ें', 'btn_file': 'फाइलें चुनें',
            'editor_main': 'स्मार्ट फोटो संपादक',
            'opt_title': 'सेव विकल्प', 'opt_zip': 'ZIP के रूप में सेव करें', 'opt_resize': '1000px में बदलें',
            'opt_format_title': 'सेव फॉर्मेट चुनें (1 अनिवार्य)', 'opt_format_png': '(वीडियो संपादन / सर्वोत्तम गुणवत्ता / पारदर्शी पृष्ठभूमि)', 'opt_format_jpeg': '(मानक गुणवत्ता / कोई त्रुटि नहीं)', 'opt_format_webp': '(वेब/ब्लॉग के लिए / न्यूनतम आकार)',
            'btn_open_editor': 'संपादक सेटिंग्स',
            'tab_auto': 'ऑटो नंबर', 'tab_manual': 'नाम पेस्ट करें', 'tab_replace': 'शब्द बदलें',
            'btn_apply_auto': 'नंबर लागू करें', 'btn_apply_manual': 'ओवरराइट करें', 'btn_apply_replace': 'शब्द बदलें',
            'ph_auto_prefix': 'उपसर्ग (उदा. Chapter4_)', 'ph_auto_suffix': 'प्रत्यय (वैकल्पिक)',
            'ph_replace_find': 'शब्द खोजें', 'ph_replace_with': 'इससे बदलें (हटाने के लिए खाली छोड़ें)',
            'list_title': 'लंबित सूची', 'btn_clear': 'सब साफ़ करें',
            'btn_process_empty': 'फाइलें जोड़ें', 'btn_process_ready': ' फाइलें तैयार',
            'guide_title': 'उपयोगकर्ता गाइड',
            'guide_1': '<strong>जोड़ें:</strong> फाइलें खींचें और छोड़ें।',
            'guide_2': '<strong>नाम बदलें:</strong> पेस्ट करें।',
            'guide_3': '<strong>संपादित करें:</strong> वॉटरमार्क मिटाएं या लोगो जोड़ें।',
            'modal_title': 'फोटो संपादक', 'modal_mode_title': 'मोड चुनें',
            'modal_mode_none': 'रीसेट करें', 'modal_mode_crop': '1. क्रॉप करें',
            'modal_mode_erase': '2. स्मार्ट इरेज़', 'modal_mode_watermark': '3. लोगो जोड़ें',
            'modal_apply': 'सभी पर लागू करें', 'compare_btn': 'तुलना करें',
            'modal_crop_label': 'क्रॉप अनुपात (%)', 'modal_erase_desc': 'मिटाने के लिए वॉटरमार्क पर खींचें।',
            'modal_erase_mosaic': 'विनाश शक्ति', 'modal_erase_blur': 'मिश्रण शक्ति', 'modal_erase_reset': 'क्षेत्र रीसेट करें',
            'modal_watermark_upload': 'लोगो अपलोड करें', 'modal_watermark_size': 'आकार', 'modal_watermark_opacity': 'अपारदर्शिता',
            'modal_placeholder': 'कृपया छवि जोड़ें।',
            'msg_added': ' फाइलें जोड़ी गईं।', 'msg_cleared': 'साफ़ किया गया।', 'msg_done': 'सफलता! 🎉'
        },
        'vi': {
            'title': 'Trình chuyển đổi CleanThink Pro', 'subtitle': 'BỘ XỬ LÝ ẢNH THÔNG MINH', 'coffee': 'Ủng hộ tôi cà phê', 'stats_label': 'Hôm nay:',
            'banner_title': 'CleanThink', 'banner_desc': 'Vượt ra ngoài sự sạch sẽ nhìn thấy được,<br>chúng tôi thiết kế không khí bạn hít thở.',
            'drop_title': 'Kéo và thả tệp vào đây', 'btn_file': 'Chọn Tệp',
            'editor_main': 'Trình chỉnh sửa ảnh thông minh',
            'opt_title': 'Tùy chọn Lưu', 'opt_zip': 'Lưu dưới dạng ZIP', 'opt_resize': 'Đổi kích thước 1000px',
            'opt_format_title': 'Định dạng Lưu (Bắt buộc 1)', 'opt_format_png': '(Chỉnh sửa video / Chất lượng cao / Nền trong suốt)', 'opt_format_jpeg': '(Chất lượng chuẩn / Không lỗi)', 'opt_format_webp': '(Web/Blog / Kích thước tối thiểu)',
            'btn_open_editor': 'Cài đặt Trình chỉnh sửa',
            'tab_auto': 'Đánh số tự động', 'tab_manual': 'Dán Tên', 'tab_replace': 'Thay thế Từ',
            'btn_apply_auto': 'Áp dụng Số', 'btn_apply_manual': 'Ghi đè Tên', 'btn_apply_replace': 'Thay thế',
            'ph_auto_prefix': 'Tiền tố (vd: Chuong4_)', 'ph_auto_suffix': 'Hậu tố (Tùy chọn)',
            'ph_replace_find': 'Tìm từ (trong tên gốc)', 'ph_replace_with': 'Thay thế bằng (để trống để xóa)',
            'list_title': 'Danh sách chờ', 'btn_clear': 'Xóa Tất cả',
            'btn_process_empty': 'Vui lòng thêm tệp', 'btn_process_ready': ' tệp đã sẵn sàng',
            'guide_title': 'Hướng dẫn sử dụng',
            'guide_1': '<strong>Thêm:</strong> Kéo và thả tệp.',
            'guide_2': '<strong>Đổi tên:</strong> Sử dụng tab dán.',
            'guide_3': '<strong>Chỉnh sửa:</strong> Mở trình chỉnh sửa để xóa hình mờ hoặc thêm logo.',
            'modal_title': 'Trình chỉnh sửa Ảnh', 'modal_mode_title': 'Chọn Chế độ',
            'modal_mode_none': 'Đặt lại Hiệu ứng', 'modal_mode_crop': '1. Cắt Viền',
            'modal_mode_erase': '2. Xóa Thông minh', 'modal_mode_watermark': '3. Thêm Logo của tôi',
            'modal_apply': 'Lưu & Áp dụng cho Tất cả', 'compare_btn': 'Giữ để So sánh',
            'modal_crop_label': 'Tỷ lệ Cắt (%)', 'modal_erase_desc': 'Kéo qua hình mờ để xóa. Điều chỉnh thanh trượt bên dưới để tự nhiên hơn.',
            'modal_erase_mosaic': 'Độ mạnh phá hủy', 'modal_erase_blur': 'Độ mạnh hòa trộn', 'modal_erase_reset': 'Đặt lại vùng',
            'modal_watermark_upload': 'Tải Logo lên (PNG)', 'modal_watermark_size': 'Kích thước Logo', 'modal_watermark_opacity': 'Độ mờ Logo',
            'modal_placeholder': 'Vui lòng thêm hình ảnh.',
            'msg_added': ' tệp đã thêm.', 'msg_cleared': 'Đã xóa danh sách.', 'msg_done': 'Áp dụng thành công! 🎉'
        }
    };

    let currentLang = 'ko';
    const langSelect = document.getElementById('lang-select');
    const userLang = navigator.language.split('-')[0];
    if (tData[userLang]) { currentLang = userLang; if(langSelect) langSelect.value = userLang; }

    function t(key) { return tData[currentLang][key] || tData['ko'][key] || key; }

    function applyTranslationsToUI() {
        const setTxt = (sel, key, isHtml=false) => { 
            const els = document.querySelectorAll(sel); 
            els.forEach(el => { if(isHtml) el.innerHTML = t(key); else el.textContent = t(key); });
        };
        
        // 🚀 추가: 입력창 배경글씨(Placeholder) 번역 함수
        const setPh = (id, key) => {
            const el = document.getElementById(id);
            if(el) el.placeholder = t(key);
        };

        setTxt('.t-title', 'title'); setTxt('.t-subtitle', 'subtitle'); setTxt('.t-coffee', 'coffee'); setTxt('.t-stats-label', 'stats_label');
        setTxt('.t-banner-title', 'banner_title'); setTxt('.t-banner-desc', 'banner_desc', true);
        setTxt('.t-drop-title', 'drop_title'); setTxt('.t-btn-file', 'btn_file');
        setTxt('.t-editor-main', 'editor_main'); setTxt('.t-opt-title', 'opt_title'); 
        setTxt('.t-opt-zip', 'opt_zip'); setTxt('.t-opt-resize', 'opt_resize');
        
        setTxt('.t-opt-format-title', 'opt_format_title');
        setTxt('.t-opt-format-png', 'opt_format_png');
        setTxt('.t-opt-format-jpeg', 'opt_format_jpeg');
        setTxt('.t-opt-format-webp', 'opt_format_webp');

        setTxt('.t-btn-open-editor', 'btn_open_editor');
        setTxt('.t-tab-auto', 'tab_auto'); setTxt('.t-tab-manual', 'tab_manual'); setTxt('.t-tab-replace', 'tab_replace');
        setTxt('.t-btn-apply-auto', 'btn_apply_auto'); setTxt('.t-btn-apply-manual', 'btn_apply_manual'); setTxt('.t-btn-apply-replace', 'btn_apply_replace');
        
        // 🚀 배경 글씨 번역 실행!
        setPh('auto-prefix', 'ph_auto_prefix');
        setPh('auto-suffix', 'ph_auto_suffix');
        setPh('replace-find', 'ph_replace_find');
        setPh('replace-with', 'ph_replace_with');

        setTxt('.t-btn-clear', 'btn_clear');
        setTxt('.t-modal-title', 'modal_title'); setTxt('.t-modal-mode-title', 'modal_mode_title');
        setTxt('.t-modal-mode-none', 'modal_mode_none'); setTxt('.t-modal-mode-crop', 'modal_mode_crop');
        setTxt('.t-modal-mode-erase', 'modal_mode_erase'); setTxt('.t-modal-mode-watermark', 'modal_mode_watermark');
        setTxt('.t-modal-apply', 'modal_apply'); setTxt('.t-compare-btn', 'compare_btn');
        setTxt('.t-modal-crop-label', 'modal_crop_label'); setTxt('.t-modal-erase-desc', 'modal_erase_desc', true);
        setTxt('.t-modal-erase-mosaic', 'modal_erase_mosaic'); setTxt('.t-modal-erase-blur', 'modal_erase_blur');
        setTxt('.t-modal-erase-reset', 'modal_erase_reset'); setTxt('.t-modal-watermark-upload', 'modal_watermark_upload');
        setTxt('.t-modal-watermark-size', 'modal_watermark_size'); setTxt('.t-modal-watermark-opacity', 'modal_watermark_opacity');
        setTxt('.t-modal-placeholder', 'modal_placeholder');
        
        const listTitle = document.querySelector('.t-list-title');
        if(listTitle) listTitle.innerHTML = `${t('list_title')} <span id="task-count" class="text-indigo-600 ml-1">0</span>`;
        if(typeof updateProcessButton === 'function') updateProcessButton(fileItems.filter(i=>i.selected).length);
    }
    
    langSelect?.addEventListener('change', (e) => {
        currentLang = e.target.value; applyTranslationsToUI(); window.renderFileList();
    });

    // --- 2. 테마 설정 (프리미엄 스위치) ---
    const pdfjs = window['pdfjs-dist/build/pdf'] || window.pdfjsLib || globalThis.pdfjsLib;
    if (pdfjs) pdfjs.GlobalWorkerOptions.workerSrc = 'pdf.worker.min.js';

    let fileItems = [];
    let isProcessing = false;
    let globalEditSettings = { mode: 'none', cropPercent: 0, eraseRect: null, eraseMosaic: 20, eraseBlur: 6, logoImg: null, logoScale: 15, logoOpacity: 90 };

    function generateSafeId() { return Math.random().toString(36).substr(2, 9); }

    const darkModeBtn = document.getElementById('btn-theme');
    function applyTheme(isDark) {
        if (isDark) { 
            document.body.classList.add('dark-mode'); 
            if (darkModeBtn) darkModeBtn.innerHTML = '<i class="fa-solid fa-sun text-yellow-400 drop-shadow-md"></i>'; 
        } else { 
            document.body.classList.remove('dark-mode'); 
            if (darkModeBtn) darkModeBtn.innerHTML = '<i class="fa-solid fa-moon text-indigo-400 drop-shadow-sm"></i>'; 
        }
    }
    let currentIsDark = localStorage.getItem('darkMode') === 'true';
    if (localStorage.getItem('darkMode') === null && window.matchMedia) { currentIsDark = window.matchMedia('(prefers-color-scheme: dark)').matches; }
    applyTheme(currentIsDark);
    
    darkModeBtn?.addEventListener('click', () => { 
        const nextDark = !document.body.classList.contains('dark-mode'); 
        localStorage.setItem('darkMode', nextDark); 
        applyTheme(nextDark); 
    });

    const toastMsg = document.getElementById('toast-message');
    function showMessage(text, type = 'info') {
        if (!toastMsg) return;
        toastMsg.className = `fixed bottom-8 left-1/2 transform -translate-x-1/2 px-6 py-3.5 rounded-full shadow-2xl text-white font-bold animate-fade-in z-[600] flex items-center gap-2.5 border text-sm whitespace-nowrap ${type === 'error' ? 'bg-red-600 border-red-500' : 'bg-gray-800 border-gray-700'}`;
        const iconDiv = document.getElementById('toast-icon');
        if (iconDiv) {
            iconDiv.className = `w-6 h-6 rounded-full flex items-center justify-center text-xs ${type === 'error' ? 'bg-white/20' : 'bg-green-500 text-white'}`;
            iconDiv.innerHTML = `<i class="fa-solid ${type === 'error' ? 'fa-xmark' : 'fa-check'}"></i>`;
        }
        document.getElementById('toast-text').textContent = text;
        toastMsg.style.display = 'flex';
        setTimeout(() => { toastMsg.style.display = 'none'; }, 3000);
    }

    // --- 3. 게이미피케이션 및 기능 ($금화 + 탄성(바운스) + 유선형 벚꽃잎) ---
    function updateTodayStats(count) {
        const todayStr = new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()).replace(/\./g, '').replace(/ /g, '-');
        const lastDate = localStorage.getItem('lastDate');
        let totalCount = parseInt(localStorage.getItem('todayCount')) || 0;

        if (lastDate !== todayStr) { 
            totalCount = 0;
            localStorage.setItem('lastDate', todayStr);
        }

        totalCount += count;
        localStorage.setItem('todayCount', totalCount);
        const countEl = document.getElementById('today-count');
        if (countEl) countEl.textContent = totalCount;
    }

    function celebrateCompletion(processedCount) {
        updateTodayStats(processedCount);

        // 오디오 실행 (음소거 상태가 아니면 재생됨)
        try { coinAudio.currentTime = 0; coinAudio.play().catch(e => {}); } catch (e) {}

        const container = document.getElementById('coin-container') || document.body;
        
        // 🌟 1. $ 기호가 들어간 밝은 금화 + 튕김(바운스) 효과
        const coinCount = processedCount >= 100 ? 150 : 50; 
        for (let i = 0; i < coinCount; i++) {
            const coin = document.createElement('div');
            
            // $ 기호와 눈부신 금화 CSS 스타일링
            coin.innerHTML = '$';
            coin.style.position = 'fixed'; 
            coin.style.width = '26px'; 
            coin.style.height = '26px';
            coin.style.backgroundColor = '#FFF700'; // 매우 밝은 순금색
            coin.style.border = '2px solid #DAA520'; // 금테두리
            coin.style.borderRadius = '50%';
            coin.style.color = '#B8860B'; // $ 글씨색
            coin.style.fontWeight = '900';
            coin.style.fontSize = '16px';
            coin.style.display = 'flex';
            coin.style.alignItems = 'center';
            coin.style.justifyContent = 'center';
            coin.style.boxShadow = '0 0 8px rgba(255, 215, 0, 0.8), inset 0 0 5px rgba(255, 255, 255, 0.9)'; // 눈부신 효과
            coin.style.zIndex = '9999'; 
            coin.style.pointerEvents = 'none';

            const startX = window.innerWidth / 2; 
            const startY = (window.innerHeight / 2) + 50;
            coin.style.left = startX + 'px'; 
            coin.style.top = startY + 'px'; 
            container.appendChild(coin);

            // 물리 효과: 훨씬 빠르고 시원하게 솟구침
            const angle = (Math.random() * Math.PI * 2); 
            const velocity = Math.random() * 30 + 15; // 속도 대폭 증가
            let currentX = startX, currentY = startY;
            let moveX = Math.cos(angle) * velocity; 
            let moveY = Math.sin(angle) * velocity - 25; // 위로 솟구치는 힘 증가
            let gravity = 1.2; // 중력 증가 (빠르게 떨어짐)
            let opacity = 1; 
            let rotation = 0;
            let rotationSpeed = (Math.random() - 0.5) * 30; // 회전 속도

            function animateCoin() {
                moveY += gravity; 
                currentX += moveX; 
                currentY += moveY; 
                
                // 바닥 바운스(튕김) 효과 구현
                if (currentY > window.innerHeight - 30) {
                    currentY = window.innerHeight - 30;
                    moveY *= -0.6; // 위로 다시 튕겨오름
                    moveX *= 0.8; // 마찰력으로 옆으로 가는 속도 감소
                }

                opacity -= 0.008; 
                rotation += rotationSpeed;
                
                coin.style.left = currentX + 'px'; 
                coin.style.top = currentY + 'px';
                coin.style.opacity = opacity; 
                coin.style.transform = `rotate(${rotation}deg)`;
                
                if (opacity > 0) requestAnimationFrame(animateCoin); 
                else coin.remove();
            }
            setTimeout(() => { requestAnimationFrame(animateCoin); }, Math.random() * 150);
        }

        // 🌟 2. 100개 이상 대량 작업 시: 흩날리는 벚꽃잎 폭죽!
        if (processedCount >= 100) {
            const pinks = ['#FFB7C5', '#FFC0CB', '#FF69B4', '#FFF0F5', '#FFE4E1']; // 벚꽃 색상톤
            for(let i = 0; i < 150; i++) {
                const petal = document.createElement('div');
                petal.style.position = 'fixed';
                petal.style.width = (Math.random() * 8 + 6) + 'px'; // 잎 크기
                petal.style.height = (Math.random() * 12 + 10) + 'px';
                petal.style.backgroundColor = pinks[Math.floor(Math.random() * pinks.length)];
                petal.style.borderRadius = '50% 0 50% 0'; // 진짜 꽃잎 모양(유선형)
                petal.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
                petal.style.zIndex = '9998';
                petal.style.pointerEvents = 'none';

                const startX = window.innerWidth / 2;
                const startY = window.innerHeight / 2 - 100; 
                petal.style.left = startX + 'px';
                petal.style.top = startY + 'px';
                container.appendChild(petal);

                let time = Math.random() * 100;
                let flutterSpeed = Math.random() * 0.1 + 0.05; // 살랑거리는 속도
                const angle = Math.random() * Math.PI * 2;
                const velocity = Math.random() * 20 + 10; 
                let currentX = startX;
                let currentY = startY;
                let moveX = Math.cos(angle) * velocity;
                let moveY = Math.sin(angle) * velocity - 15; 
                let gravity = 0.15; // 벚꽃잎은 아주 천천히 떨어짐
                let opacity = 1;
                let rotation = Math.random() * 360;

                function animatePetal() {
                    time += flutterSpeed;
                    moveY += gravity;
                    
                    // 공기저항을 받아 좌우로 흩날리는 모션 추가
                    currentX += moveX + Math.sin(time) * 3;
                    currentY += moveY;
                    
                    // 공기 저항 (옆으로 퍼지는 속도가 금방 줄어듦)
                    moveX *= 0.95;
                    if(moveY > 5) moveY = 5; // 낙하 최고속도 제한 (살랑살랑)

                    opacity -= 0.005; // 금화보다 더 오래 남아있음
                    rotation += Math.sin(time) * 5; // 떨어지면서 앞뒤로 흔들림
                    
                    petal.style.left = currentX + 'px';
                    petal.style.top = currentY + 'px';
                    petal.style.opacity = opacity;
                    petal.style.transform = `rotate(${rotation}deg)`;
                    
                    if(opacity > 0) requestAnimationFrame(animatePetal);
                    else petal.remove();
                }
                animatePetal();
            }
        }
    }

    function initStats() {
        const todayStr = new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()).replace(/\./g, '').replace(/ /g, '-');
        if (localStorage.getItem('lastDate') !== todayStr) {
            localStorage.setItem('todayCount', 0);
            localStorage.setItem('lastDate', todayStr);
        }
        const countEl = document.getElementById('today-count');
        if (countEl) countEl.textContent = localStorage.getItem('todayCount') || 0;
    }
    initStats();

    // --- 4. 파일 리스트 UI ---
    const fileListContainer = document.getElementById('file-list-container');
    const btnProcess = document.getElementById('btn-process');
    
    window.updateProcessButton = function(count) {
        if (!btnProcess) return;
        if (count === 0 || isProcessing) {
            btnProcess.disabled = true;
            btnProcess.className = "w-full py-4 rounded-2xl font-extrabold text-xl flex items-center justify-center gap-3 bg-gray-300 text-white cursor-not-allowed shadow-md transition-all";
            btnProcess.innerHTML = `<i class="fa-solid ${isProcessing ? 'fa-spinner fa-spin' : 'fa-bolt'}"></i> <span>${isProcessing ? '작업 중...' : t('btn_process_empty')}</span>`;
        } else {
            btnProcess.disabled = false;
            btnProcess.className = "w-full py-4 rounded-2xl font-extrabold text-xl flex items-center justify-center gap-3 bg-indigo-600 text-white shadow-xl hover:bg-indigo-700 active:scale-95 transition-all";
            btnProcess.innerHTML = `<i class="fa-solid fa-bolt text-yellow-300"></i> <span>${count}${t('btn_process_ready')}</span>`;
        }
    };

    window.renderFileList = function() {
        if (!fileListContainer) return;
        const selectedCount = fileItems.filter(item => item.selected).length;
        const taskCountEl = document.getElementById('task-count');
        if (taskCountEl) taskCountEl.textContent = selectedCount;
        document.getElementById('btn-clear-all')?.classList.toggle('hidden', fileItems.length === 0);
        
        const chkWebp = document.querySelector('input[name="save-format"]:checked');
        const targetExt = chkWebp ? `.${chkWebp.value}` : '.png';

        if (fileItems.length === 0) {
            fileListContainer.innerHTML = `
                <div class="h-full flex flex-col items-center justify-center text-gray-500 p-6 pointer-events-none">
                    <div class="bg-white dark:bg-gray-800 p-5 rounded-full shadow-sm mb-4 border border-gray-200 dark:border-gray-700 transition-colors"><i class="fa-regular fa-folder-open text-4xl text-indigo-300 dark:text-indigo-500"></i></div>
                    <h3 class="font-extrabold text-lg text-gray-800 dark:text-gray-200 mb-2 transition-colors">${t('guide_title')}</h3>
                    <div class="text-sm space-y-3 text-left w-full max-w-sm bg-white dark:bg-gray-800 p-5 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm leading-relaxed transition-colors">
                        <p><i class="fa-solid fa-check text-green-500 mr-1.5"></i> ${t('guide_1')}</p>
                        <p><i class="fa-solid fa-check text-green-500 mr-1.5"></i> ${t('guide_2')}</p>
                        <p><i class="fa-solid fa-check text-green-500 mr-1.5"></i> ${t('guide_3')}</p>
                    </div>
                </div>`;
            window.updateProcessButton(0);
            return;
        }

        fileListContainer.innerHTML = '';
        let dragStartIndex = null;

        fileItems.forEach((item, index) => {
            const div = document.createElement('div');
            div.className = `flex items-center gap-3 p-2.5 rounded-xl border transition-all bg-white dark:bg-gray-800 ${item.selected ? 'border-indigo-400 shadow-md' : 'border-gray-200 dark:border-gray-700 opacity-90'}`;
            div.draggable = true; 
            const mediaDisplay = item.thumbUrl ? `<img src="${item.thumbUrl}" class="w-full h-full object-cover rounded-lg">` : `<i class="fa-solid fa-file text-xl text-gray-400"></i>`;

            div.innerHTML = `
                <div class="cursor-move text-gray-400 hover:text-indigo-600 px-1"><i class="fa-solid fa-grip-vertical"></i></div>
                <div class="relative w-5 h-5 flex-shrink-0">
                    <input type="checkbox" ${item.selected ? 'checked' : ''} class="item-checkbox absolute inset-0 opacity-0 cursor-pointer z-10" data-id="${item.id}">
                    <div class="w-full h-full rounded border-2 flex items-center justify-center transition-colors ${item.selected ? 'bg-indigo-500 border-indigo-500' : 'border-gray-300 dark:border-gray-600'}">
                        ${item.selected ? '<i class="fa-solid fa-check text-white text-[8px]"></i>' : ''}
                    </div>
                </div>
                <div class="w-12 h-12 flex-shrink-0 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm bg-gray-50 dark:bg-gray-900 flex items-center justify-center transition-colors">${mediaDisplay}</div>
                <div class="flex-1 flex flex-col min-w-0">
                    <div class="flex items-center gap-1.5">
                        <input type="text" value="${item.customName}" class="item-name w-full bg-transparent font-bold text-sm outline-none border-b border-transparent focus:border-indigo-500 truncate py-0.5" data-id="${item.id}">
                        <span class="text-[10px] font-bold text-gray-500 bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 rounded border border-gray-200 dark:border-gray-600 flex-shrink-0 transition-colors">${item.isConvertible ? targetExt : item.originalExt}</span>
                    </div>
                    <span class="text-[10px] text-gray-400 truncate mt-1">${item.originalName}</span>
                </div>
                <button class="item-delete flex-shrink-0 w-7 h-7 rounded-md text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-gray-700 transition-colors" data-id="${item.id}"><i class="fa-solid fa-xmark"></i></button>
            `;
            div.addEventListener('dragstart', () => { dragStartIndex = index; div.classList.add('opacity-40'); });
            div.addEventListener('dragover', (e) => e.preventDefault());
            div.addEventListener('drop', (e) => {
                e.preventDefault();
                if (dragStartIndex !== null && dragStartIndex !== index) {
                    const draggedItem = fileItems[dragStartIndex];
                    fileItems.splice(dragStartIndex, 1);
                    fileItems.splice(index, 0, draggedItem);
                    window.renderFileList();
                }
            });
            fileListContainer.appendChild(div);
        });

        document.querySelectorAll('.item-checkbox').forEach(el => el.addEventListener('change', e => {
            const item = fileItems.find(i => i.id === e.target.dataset.id);
            if (item) item.selected = e.target.checked; window.renderFileList();
        }));
        document.querySelectorAll('.item-name').forEach(el => el.addEventListener('input', e => {
            const item = fileItems.find(i => i.id === e.target.dataset.id);
            if (item) item.customName = e.target.value;
        }));
        document.querySelectorAll('.item-delete').forEach(el => el.addEventListener('click', e => {
            fileItems = fileItems.filter(i => i.id !== e.currentTarget.dataset.id); window.renderFileList();
        }));

        window.updateProcessButton(selectedCount);
        if (window.updateModalPreview) window.updateModalPreview();
    };

    // --- 5. 드래그앤드롭 (폴더 제외) ---
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');

    async function handleFiles(files) {
        if (!files || files.length === 0) return;
        const regularFiles = Array.from(files).filter(f => !f.name.toLowerCase().endsWith('.pdf'));
        const pdfFiles = Array.from(files).filter(f => f.name.toLowerCase().endsWith('.pdf'));

        if (regularFiles.length > 0) {
            const newItems = regularFiles.map(file => {
                const thumbUrl = file.type.startsWith('image/') ? URL.createObjectURL(file) : null;
                const extIdx = file.name.lastIndexOf('.');
                const nameWithoutExt = extIdx > -1 ? file.name.substring(0, extIdx) : file.name;
                const isConvertible = file.type.startsWith('image/') || file.type === 'text/plain';
                return { id: generateSafeId(), file, originalName: file.name, customName: nameWithoutExt, selected: true, isConvertible, originalExt: '.jpg', thumbUrl };
            });
            fileItems = [...fileItems, ...newItems];
            showMessage(`${regularFiles.length}${t('msg_added')}`, 'success');
        }
        window.renderFileList();

        for (const file of pdfFiles) {
            if(!pdfjs) continue;
            isProcessing = true; window.updateProcessButton(1);
            try {
                const arrayBuffer = await file.arrayBuffer();
                const pdf = await pdfjs.getDocument({ data: new Uint8Array(arrayBuffer) }).promise;
                const newPdfFiles = [];
                for (let i = 1; i <= pdf.numPages; i++) {
                    const page = await pdf.getPage(i);
                    const viewport = page.getViewport({ scale: 2.0 }); 
                    const canvas = document.createElement('canvas'); 
                    const ctx = canvas.getContext('2d');
                    canvas.width = viewport.width; canvas.height = viewport.height;
                    await page.render({ canvasContext: ctx, viewport: viewport }).promise;
                    
                    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
                    const cleanName = file.name.replace(/\.[^/.]+$/, "");
                    const blob = await (await fetch(dataUrl)).blob();
                    const imgFile = new File([blob], `${cleanName}_${i}.jpg`, { type: 'image/jpeg' });
                    newPdfFiles.push({ id: generateSafeId(), file: imgFile, originalName: imgFile.name, customName: `${cleanName}_${String(i).padStart(3, '0')}`, selected: true, isConvertible: true, originalExt: '.jpg', thumbUrl: dataUrl });
                }
                fileItems = [...fileItems, ...newPdfFiles];
            } catch (e) {} 
            finally { isProcessing = false; window.renderFileList(); }
        }
    }

    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        window.addEventListener(eventName, e => {
            e.preventDefault(); e.stopPropagation();
        }, { passive: false });
    });

    if (dropZone) {
        dropZone.addEventListener('dragenter', e => {
            e.preventDefault(); e.stopPropagation();
            dropZone.classList.add('border-indigo-400', 'bg-indigo-50');
            if(document.body.classList.contains('dark-mode')) dropZone.classList.add('dark:bg-indigo-900', 'dark:bg-opacity-20');
        });
        dropZone.addEventListener('dragover', e => {
            e.preventDefault(); e.stopPropagation();
            e.dataTransfer.dropEffect = 'copy';
            dropZone.classList.add('border-indigo-400', 'bg-indigo-50');
            if(document.body.classList.contains('dark-mode')) dropZone.classList.add('dark:bg-indigo-900', 'dark:bg-opacity-20');
        });
        dropZone.addEventListener('dragleave', e => {
            e.preventDefault(); e.stopPropagation();
            if (!dropZone.contains(e.relatedTarget)) {
                dropZone.classList.remove('border-indigo-400', 'bg-indigo-50', 'dark:bg-indigo-900', 'dark:bg-opacity-20');
            }
        });
        dropZone.addEventListener('drop', e => {
            e.preventDefault(); e.stopPropagation();
            dropZone.classList.remove('border-indigo-400', 'bg-indigo-50', 'dark:bg-indigo-900', 'dark:bg-opacity-20');
            if (e.dataTransfer && e.dataTransfer.files.length > 0) handleFiles(e.dataTransfer.files);
        });
    }

    document.getElementById('btn-file-select')?.addEventListener('click', () => fileInput?.click());
    fileInput?.addEventListener('change', (e) => { handleFiles(e.target.files); e.target.value=''; });
    
    document.getElementById('btn-clear-all')?.addEventListener('click', () => { fileItems = []; window.renderFileList(); showMessage(t('msg_cleared')); });
    document.getElementById('chk-zip')?.addEventListener('change', () => window.updateProcessButton(fileItems.filter(i=>i.selected).length));
    document.querySelectorAll('input[name="save-format"]').forEach(radio => {
        radio.addEventListener('change', window.renderFileList);
    });


    // --- 6. 렌더링 및 다운로드 ---
    const renderImageToCanvas = (file, editSettings, doResize) => new Promise((resolve) => {
        const fr = new FileReader();
        fr.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                let sourceX = 0, sourceY = 0, sourceWidth = img.width, sourceHeight = img.height;
                
                if (editSettings.cropPercent > 0) {
                    const cropX = Math.round(img.width * (editSettings.cropPercent / 100));
                    const cropY = Math.round(img.height * (editSettings.cropPercent / 100));
                    sourceX = cropX; sourceY = cropY;
                    sourceWidth = img.width - (cropX * 2); sourceHeight = img.height - (cropY * 2);
                }
                
                let targetWidth = sourceWidth, targetHeight = sourceHeight;
                if (doResize && targetWidth > 1000) {
                    const ratio = 1000 / targetWidth;
                    targetWidth = 1000; targetHeight = Math.round(targetHeight * ratio);
                }

                const canvas = document.createElement('canvas'); 
                canvas.width = targetWidth; canvas.height = targetHeight; 
                const ctx = canvas.getContext('2d', { willReadFrequently: true });
                ctx.drawImage(img, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, targetWidth, targetHeight);

                if (editSettings.eraseRect && editSettings.eraseRect.w > 0) {
                    const rx = Math.floor(targetWidth * editSettings.eraseRect.x);
                    const ry = Math.floor(targetHeight * editSettings.eraseRect.y);
                    const rw = Math.floor(targetWidth * editSettings.eraseRect.w);
                    const rh = Math.floor(targetHeight * editSettings.eraseRect.h);

                    const mosaicStr = editSettings.eraseMosaic || 20;
                    const blurStr = editSettings.eraseBlur || 6;

                    if (rw > 0 && rh > 0) {
                        try {
                            const p1 = ctx.getImageData(Math.max(0, rx - 1), Math.max(0, ry - 1), 1, 1).data;
                            const p2 = ctx.getImageData(Math.min(targetWidth - 1, rx + rw + 1), Math.max(0, ry - 1), 1, 1).data;
                            const p3 = ctx.getImageData(Math.max(0, rx - 1), Math.min(targetHeight - 1, ry + rh + 1), 1, 1).data;
                            const p4 = ctx.getImageData(Math.min(targetWidth - 1, rx + rw + 1), Math.min(targetHeight - 1, ry + rh + 1), 1, 1).data;
                            const r = Math.round((p1[0] + p2[0] + p3[0] + p4[0]) / 4);
                            const g = Math.round((p1[1] + p2[1] + p3[1] + p4[1]) / 4);
                            const b = Math.round((p1[2] + p2[2] + p3[2] + p4[2]) / 4);

                            ctx.fillStyle = `rgb(${r},${g},${b})`;
                            ctx.fillRect(rx - 1, ry - 1, rw + 2, rh + 2);
                            ctx.save();
                            ctx.filter = `blur(${blurStr}px)`;
                            ctx.drawImage(canvas, rx - blurStr, ry - blurStr, rw + blurStr*2, rh + blurStr*2, rx - blurStr, ry - blurStr, rw + blurStr*2, rh + blurStr*2);
                            ctx.restore();
                        } catch(err) {
                            const tempCanvas = document.createElement('canvas');
                            tempCanvas.width = Math.max(1, Math.ceil(rw / mosaicStr)); 
                            tempCanvas.height = Math.max(1, Math.ceil(rh / mosaicStr));
                            const tCtx = tempCanvas.getContext('2d');
                            tCtx.drawImage(canvas, rx, ry, rw, rh, 0, 0, tempCanvas.width, tempCanvas.height);
                            
                            ctx.save();
                            ctx.imageSmoothingEnabled = false; 
                            ctx.drawImage(tempCanvas, 0, 0, tempCanvas.width, tempCanvas.height, rx - 2, ry - 2, rw + 4, rh + 4);
                            ctx.filter = `blur(${blurStr + 2}px)`; 
                            ctx.drawImage(canvas, rx - 6, ry - 6, rw + 12, rh + 12, rx - 6, ry - 6, rw + 12, rh + 12);
                            ctx.restore();
                        }
                    }
                }

                if (editSettings.logoImg) {
                    ctx.save();
                    const logoW = targetWidth * ((editSettings.logoScale || 15) / 100);
                    const logoH = logoW * (editSettings.logoImg.height / editSettings.logoImg.width);
                    const padding = Math.max(10, targetWidth * 0.02);
                    ctx.globalAlpha = (editSettings.logoOpacity || 90) / 100; 
                    ctx.drawImage(editSettings.logoImg, targetWidth - logoW - padding, targetHeight - logoH - padding, logoW, logoH);
                    ctx.restore();
                }
                resolve(canvas);
            };
            img.src = e.target.result;
        };
        fr.readAsDataURL(file);
    });

    btnProcess?.addEventListener('click', async () => {
        // [중요] 모바일 및 크롬 정책 회피를 위해 클릭 즉시 빈 오디오 재생/정지
        if(!isMuted) coinAudio.play().then(() => coinAudio.pause()).catch(() => {});

        const filesToProcess = fileItems.filter(item => item.selected);
        if (filesToProcess.length === 0) return;
        
        isProcessing = true; window.updateProcessButton(filesToProcess.length);
        const isZip = document.getElementById('chk-zip')?.checked ?? true;
        const formatRadio = document.querySelector('input[name="save-format"]:checked');
        const formatVal = formatRadio ? formatRadio.value : 'png';
        const doResize = document.getElementById('chk-resize')?.checked ?? false;
        const currentSettings = globalEditSettings;
        
        let mimeType = 'image/png';
        if(formatVal === 'jpeg') mimeType = 'image/jpeg';
        else if(formatVal === 'webp') mimeType = 'image/webp';
        
        const fileExt = `.${formatVal}`;
        const zip = window.JSZip ? new window.JSZip() : null;

        for (let i = 0; i < filesToProcess.length; i++) {
            const item = filesToProcess[i];
            const finalName = item.customName.trim() || `File_${i+1}`;
            try {
                if (item.isConvertible && item.file.type.startsWith('image/')) {
                    const canvas = await renderImageToCanvas(item.file, currentSettings, doResize);
                    const dataUrl = canvas.toDataURL(mimeType, formatVal === 'png' ? undefined : 0.85);
                    if (isZip && zip) zip.file(finalName + fileExt, dataUrl.split(',')[1], {base64: true});
                    else saveAs(await (await fetch(dataUrl)).blob(), finalName + fileExt);
                } else {
                    if (isZip && zip) zip.file(item.originalName, item.file);
                    else saveAs(item.file, item.originalName);
                }
            } catch (e) { console.error(e); }
        }
        if (isZip && zip) {
            const content = await zip.generateAsync({type: "blob"});
            saveAs(content, `Converter_Results_${Date.now()}.zip`);
        }
        
        isProcessing = false; 
        window.renderFileList(); 
        showMessage(t('msg_done'), 'success');

        // 변환 성공 시 화려한 폭발 실행
        celebrateCompletion(filesToProcess.length);
    });

    // --- 7. UI 제어 ---
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.tab-btn').forEach(b => { b.classList.remove('bg-white', 'shadow', 'text-indigo-600', 'dark:bg-gray-700', 'dark:text-indigo-400'); b.classList.add('text-gray-500'); });
            e.target.classList.add('bg-white', 'shadow', 'text-indigo-600'); e.target.classList.remove('text-gray-500');
            if (document.body.classList.contains('dark-mode')) e.target.classList.add('dark:bg-gray-700', 'dark:text-indigo-400');
            document.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden'));
            document.getElementById(`panel-${e.target.dataset.target}`)?.classList.remove('hidden');
        });
    });

    document.getElementById('btn-apply-auto')?.addEventListener('click', () => {
        const prefix = document.getElementById('auto-prefix')?.value || '';
        let start = parseInt(document.getElementById('auto-start')?.value); if(isNaN(start)) start=0;
        let idx = 0; fileItems.forEach(item => { if(item.selected) { item.customName = `${prefix}${String(start + idx).padStart(3, '0')}`; idx++; } });
        window.renderFileList(); showMessage(t('msg_done'));
    });
    document.getElementById('btn-apply-replace')?.addEventListener('click', () => {
        const findStr = document.getElementById('replace-find')?.value || '';
        const replaceStr = document.getElementById('replace-with')?.value || '';
        if (!findStr) return;
        let isRegex = false, regexObj = null;
        if (findStr.startsWith('/') && findStr.lastIndexOf('/') > 0) { try { regexObj = new RegExp(findStr.substring(1, findStr.lastIndexOf('/')), findStr.substring(findStr.lastIndexOf('/') + 1) || 'g'); isRegex = true; } catch(e) {} }
        fileItems.forEach(item => { if(item.selected) item.customName = isRegex ? item.customName.replace(regexObj, replaceStr) : item.customName.split(findStr).join(replaceStr); });
        window.renderFileList(); showMessage(t('msg_done'));
    });
    document.getElementById('btn-apply-manual')?.addEventListener('click', () => {
        const names = document.getElementById('bulk-names')?.value.split(/[\n,]+/).map(n => n.trim()).filter(n => n !== '');
        if (!names.length) return;
        let idx = 0; fileItems.forEach(item => { if(item.selected && idx < names.length) { item.customName = names[idx]; idx++; } });
        window.renderFileList(); showMessage(t('msg_done'));
    });

    const modal = document.getElementById('crop-modal');
    const btnOpenEditor = document.getElementById('btn-open-editor');
    const modalPreviewWrapper = document.getElementById('modal-preview-wrapper');
    const imgOriginal = document.getElementById('modal-preview-img-original');
    const canvasPreview = document.getElementById('modal-preview-canvas');
    const drawLayer = document.getElementById('modal-preview-draw-layer');
    const overlayErase = document.getElementById('modal-preview-overlay-erase');
    const btnCompare = document.getElementById('btn-compare');

    let modalZoomLevel = 100;
    function updateZoomDisplay() {
        const zoomText = document.getElementById('zoom-level-text');
        if(zoomText) zoomText.textContent = modalZoomLevel + '%';
        if(modalPreviewWrapper) modalPreviewWrapper.style.transform = `scale(${modalZoomLevel / 100})`;
    }
    document.getElementById('btn-zoom-in')?.addEventListener('click', () => { modalZoomLevel += 25; if (modalZoomLevel > 300) modalZoomLevel = 300; updateZoomDisplay(); });
    document.getElementById('btn-zoom-out')?.addEventListener('click', () => { modalZoomLevel -= 25; if (modalZoomLevel < 50) modalZoomLevel = 50; updateZoomDisplay(); });

    btnOpenEditor?.addEventListener('click', () => {
        if(!modal) return;
        modal.classList.remove('hidden'); modal.classList.add('flex');
        modalZoomLevel = 100; updateZoomDisplay(); 
        setTimeout(() => modal.classList.remove('opacity-0'), 10);
        if(window.updateModalPreview) window.updateModalPreview();
    });

    const closeModal = () => { 
        if(!modal) return;
        modal.classList.remove('opacity-100'); modal.classList.add('opacity-0');
        setTimeout(() => { modal.classList.add('hidden'); modal.classList.remove('flex'); }, 300);
    };
    document.getElementById('btn-close-modal')?.addEventListener('click', closeModal);

    document.querySelectorAll('.editor-mode-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const mode = e.target.dataset.mode;
            
            if (mode === 'none') {
                globalEditSettings.cropPercent = 0;
                globalEditSettings.eraseRect = null;
                globalEditSettings.logoImg = null;
                if(document.getElementById('modal-crop-slider')) document.getElementById('modal-crop-slider').value = 0;
                if(document.getElementById('modal-crop-number')) document.getElementById('modal-crop-number').value = 0;
                if(document.getElementById('logo-upload')) document.getElementById('logo-upload').value = '';
                overlayErase?.classList.add('hidden');
            }

            document.querySelectorAll('.editor-mode-btn').forEach(b => {
                b.classList.remove('bg-white', 'shadow-sm', 'text-indigo-600', 'border-indigo-200');
                b.classList.add('bg-gray-50', 'text-gray-600', 'border-gray-200');
            });
            e.target.classList.add('bg-white', 'shadow-sm', 'text-indigo-600', 'border-indigo-200');
            e.target.classList.remove('bg-gray-50', 'text-gray-600', 'border-gray-200');
            
            document.getElementById('modal-settings-crop')?.classList.toggle('hidden', mode !== 'crop');
            document.getElementById('modal-settings-erase')?.classList.toggle('hidden', mode !== 'erase');
            document.getElementById('modal-settings-watermark')?.classList.toggle('hidden', mode !== 'watermark');
            
            document.getElementById('modal-preview-overlay-crop')?.classList.toggle('hidden', mode !== 'crop');
            drawLayer?.classList.toggle('hidden', mode !== 'erase');
            
            if (mode === 'erase' && globalEditSettings.eraseRect) overlayErase?.classList.remove('hidden');
            else if (mode !== 'erase') overlayErase?.classList.add('hidden');
            
            globalEditSettings.mode = mode;
            window.updateModalPreview();
        });
    });

    const cropSlider = document.getElementById('modal-crop-slider');
    const cropNumber = document.getElementById('modal-crop-number');
    function updateCrop(val) {
        let num = parseFloat(val);
        if(isNaN(num)) num = 0; if(num > 30) num = 30; if(num < 0) num = 0;
        if(cropSlider) cropSlider.value = num;
        if(cropNumber) cropNumber.value = num;
        const ol = document.getElementById('modal-preview-overlay-crop');
        if(ol) { ol.style.top = num+'%'; ol.style.bottom = num+'%'; ol.style.left = num+'%'; ol.style.right = num+'%'; }
        globalEditSettings.cropPercent = num;
        window.updateModalPreview();
    }
    cropSlider?.addEventListener('input', (e) => updateCrop(e.target.value));
    cropNumber?.addEventListener('input', (e) => updateCrop(e.target.value));

    document.getElementById('modal-erase-mosaic-slider')?.addEventListener('input', (e) => {
        document.getElementById('modal-erase-mosaic-display').textContent = e.target.value;
        globalEditSettings.eraseMosaic = parseInt(e.target.value); window.updateModalPreview();
    });
    document.getElementById('modal-erase-blur-slider')?.addEventListener('input', (e) => {
        document.getElementById('modal-erase-blur-display').textContent = e.target.value + 'px';
        globalEditSettings.eraseBlur = parseInt(e.target.value); window.updateModalPreview();
    });

    document.getElementById('logo-upload')?.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const img = new Image();
                img.onload = () => { globalEditSettings.logoImg = img; window.updateModalPreview(); };
                img.src = event.target.result;
            };
            reader.readAsDataURL(file);
        }
    });
    document.getElementById('modal-logo-slider')?.addEventListener('input', (e) => {
        document.getElementById('modal-logo-display').textContent = e.target.value + '%';
        globalEditSettings.logoScale = parseInt(e.target.value); window.updateModalPreview();
    });
    document.getElementById('modal-logo-opacity-slider')?.addEventListener('input', (e) => {
        document.getElementById('modal-logo-opacity-display').textContent = e.target.value + '%';
        globalEditSettings.logoOpacity = parseInt(e.target.value); window.updateModalPreview();
    });

    let isDrawing = false, startX, startY;
    let tempEraseRect = globalEditSettings.eraseRect;

    drawLayer?.addEventListener('mousedown', e => {
        isDrawing = true;
        const rect = drawLayer.getBoundingClientRect();
        startX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        startY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
        if(overlayErase) {
            overlayErase.className = 'absolute border-2 border-dashed border-green-500 bg-green-500 bg-opacity-20 pointer-events-none z-40';
            overlayErase.style.left = (startX * 100) + '%'; 
            overlayErase.style.top = (startY * 100) + '%';
            overlayErase.style.width = '0%'; 
            overlayErase.style.height = '0%';
            overlayErase.classList.remove('hidden');
        }
    });

    window.addEventListener('mousemove', e => {
        if (!isDrawing || !drawLayer || !overlayErase) return;
        const rect = drawLayer.getBoundingClientRect();
        let currX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        let currY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
        
        const x = Math.min(startX, currX), y = Math.min(startY, currY);
        const w = Math.abs(currX - startX), h = Math.abs(currY - startY);
        
        overlayErase.style.left = (x * 100) + '%'; overlayErase.style.top = (y * 100) + '%';
        overlayErase.style.width = (w * 100) + '%'; overlayErase.style.height = (h * 100) + '%';
        tempEraseRect = { x, y, w, h };
    });

    window.addEventListener('mouseup', () => { 
        if(isDrawing) {
            isDrawing = false; 
            globalEditSettings.eraseRect = tempEraseRect;
            window.updateModalPreview();
        }
    });

    document.getElementById('btn-reset-erase')?.addEventListener('click', () => { 
        tempEraseRect = null; globalEditSettings.eraseRect = null; overlayErase?.classList.add('hidden'); 
        window.updateModalPreview();
    });

    document.getElementById('btn-apply-modal')?.addEventListener('click', () => {
        const btnOpenEditor = document.getElementById('btn-open-editor');
        const statusText = document.getElementById('editor-status-text');

        let appliedEffects = [];
        if (globalEditSettings.cropPercent > 0) appliedEffects.push('비율 자르기');
        if (globalEditSettings.eraseRect) appliedEffects.push('스마트 지우기');
        if (globalEditSettings.logoImg) appliedEffects.push('로고 추가');

        if (btnOpenEditor && statusText) {
            if (appliedEffects.length > 0) {
                btnOpenEditor.className = "w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl text-xs shadow-md flex items-center justify-center gap-2 transition";
                statusText.innerHTML = `다중 설정 켜짐 <span class="bg-yellow-400 text-indigo-900 px-2 py-0.5 rounded-md text-[10px] ml-2 font-extrabold">${appliedEffects.join(' + ')}</span>`;
            } else {
                btnOpenEditor.className = "w-full bg-white border border-gray-300 text-gray-700 font-bold py-3 rounded-xl text-xs shadow-sm flex items-center justify-center gap-2 hover:bg-gray-50 transition dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700";
                statusText.textContent = t('btn_open_editor');
            }
        }
        closeModal(); showMessage(t('msg_done'), 'success');
    });

    btnCompare?.addEventListener('mousedown', () => { imgOriginal.classList.remove('opacity-0'); canvasPreview.classList.add('opacity-0'); });
    btnCompare?.addEventListener('mouseup', () => { imgOriginal.classList.add('opacity-0'); canvasPreview.classList.remove('opacity-0'); });
    btnCompare?.addEventListener('mouseleave', () => { imgOriginal.classList.add('opacity-0'); canvasPreview.classList.remove('opacity-0'); });

    window.updateModalPreview = async function() {
        const placeholder = document.getElementById('modal-preview-placeholder');
        if(!modalPreviewWrapper || !imgOriginal || !canvasPreview || !placeholder) return;

        const firstImg = fileItems.find(item => item.isConvertible && item.file.type.startsWith('image/'));
        if (firstImg) {
            const fr = new FileReader();
            fr.onload = async (e) => { 
                imgOriginal.src = e.target.result;
                const canvas = await renderImageToCanvas(firstImg.file, globalEditSettings, false);
                canvasPreview.width = canvas.width; canvasPreview.height = canvas.height;
                const ctx = canvasPreview.getContext('2d');
                ctx.drawImage(canvas, 0, 0);
                
                placeholder.classList.add('hidden'); 
                modalPreviewWrapper.classList.remove('hidden');
            };
            fr.readAsDataURL(firstImg.file);
        } else {
            modalPreviewWrapper.classList.add('hidden'); placeholder.classList.remove('hidden');
        }
    };

    // 🚨 오늘의 성과 초기화 로직
    document.getElementById('btn-reset-stats')?.addEventListener('click', () => {
        if (confirm('오늘의 성과를 0으로 초기화할까요?')) {
            localStorage.setItem('todayCount', 0);
            const countEl = document.getElementById('today-count');
            if (countEl) countEl.textContent = '0';
            showMessage('오늘의 성과가 초기화되었습니다.');
        }
    });

    applyTranslationsToUI();
    window.renderFileList();
});