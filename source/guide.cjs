
const {url,sets,colors,wheel}=require('./catalogue.cjs');
const link=(href,label)=>`<a href="${href}">${label}</a>`;
const shop=(page,label)=>link('corporate/'+url(page),label);
const doc=(href,label)=>`<a href="${href}" target="_blank" rel="noopener">${label} ↗</a>`;
const example=(file,label)=>link('corporate/'+file,label);
const table=(heads,rows)=>`<table><thead><tr>${heads.map(s=>`<th scope="col">${s}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map((s,i)=>`<td data-label="${heads[i]}">${s}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const map=`
<h1>Как устроена витрина</h1>
<p class="intro">В шапке пять разделов. До любого товара можно дойти из каталога за один клик. Поиск и корзина всегда под рукой.</p>
<h2>Основное меню</h2>
${table(['Страница','Что видит покупатель','В Big Cartel'],[
 [shop('home','Home'),'Колёса, наличие, Humon TV и сумка.','Home'],
 [shop('products','Products'),'Каталог с фильтрами TOP, TOP-S и Accessories.','Products'],
 [shop('shape','Shape Guide'),'Сравнение диаметров и ширины в каждом из шести цветов.','Своя страница'],
 [shop('letter','CEO Letter'),'Личное письмо Mykyta Malkov, история Humon и три отдела компании.','Своя страница'],
 [shop('contact','Contact'),'Вопрос по товару и ссылки на помощь. В демо форма показывает черновик.','Contact']
])}
<h2>Карточки товаров</h2>
<p>Шесть цветов × два профиля и один аксессуар. Каждая ссылка открывает соответствующую карточку.</p>
<div class="range">${colors.map(c=>`<section><img src="assets/${c}.webp" alt=""><b>${c.toUpperCase()}</b><div>${example(wheel(c),'TOP')}${example(wheel(c,true),'TOP-S')}</div></section>`).join('')}</div>
<div class="extras">${shop('bag','<img src="assets/bag.webp" alt="">Utility Carry Module')}</div>
<p class="aside">Цены и остатки товаров нужно брать из магазина.</p>
<h2>Дополнительные страницы</h2>
${table(['Раздел','Переход','Роль'],[
 [shop('tv','Humon TV'),'Главная → Humon TV','Видео, ссылка на YouTube и переход к каталогу.'],
 [shop('search','Search'),'Лупа в шапке','Поиск по названию, типу, цвету и размеру.'],
 [shop('cart','Cart'),'Шапка','Тест количества и суммы на примере сумки. Оплата отключена.'],
 [shop('project','Wheel index'),'CEO Letter → Wheel index','Все цвета и профили. Адрес project.html сохранён.'],
 [shop('company','Company profile'),'CEO Letter → Company profile','Информация о компании и ссылки на разделы.'],
 [shop('lab','R&D'),'Wheel index → Inside a wheel','Схема подшипника, состав набора и сравнение профилей.'],
 [shop('alerts','Restock alerts'),'Карточка → Notify me','Демонстрация формы. Реальная подписка не подключена.']
])}
<p class="aside">Итого 25 разных страниц. Главная доступна по двум путям для совместимости со старыми ссылками. Письмо составлено на основе интервью WeOuri × Humon Industries. Перед публикацией стоит согласовать текст с Mykyta.</p>`;
const components=`
<h1>Общие элементы</h1>
<p class="intro">Шапку и подвал меняем один раз. Вёрстку магазина собирает одна команда. Цвета можно обновить без сборки.</p>
<h2>Где что редактировать</h2>
${table(['Элемент','Состав и применение','Исходник'],[
 [shop('home','Header'),'Знак, название, поиск и корзина со счётчиком. Главное меню показывает активный раздел. На демо есть меню Colours.','layout.cjs · masthead'],
 [shop('home','Footer'),'Название компании, R&D, уведомления, Instagram и ссылка на сайт. Общий для всех страниц.','layout.cjs · footer'],
 [shop('home','Баннер'),'Фотография, векторный глобус и редактируемый заголовок. Весь текст хранится отдельно от изображения.','home.cjs · banner'],
 [shop('home','Humon TV'),'Обложка открывает страницу видео. Кнопка ▶ запускает ролик на главной. Весь блок можно скрыть.','video.cjs · videoBlock'],
 [shop('products','Карточка в списке'),'Фото, цвет, форма и цена. Общая для главной, каталога и рекомендаций.','blocks.cjs · part, lineup'],
 [example(wheel('ocean'),'Карточка колёс'),'Один шаблон для 12 наборов. Галерея, профиль, размеры, цена и действие по наличию.','products.cjs · wheelPage'],
 [shop('shape','Характеристики'),'Таблица свойств и изображения с размерами для колёс и Shape Guide. Таблица также используется у сумки.','blocks.cjs · specs, dim'],
 [shop('bag','Количество'),'На карточке сумки и в корзине работают одинаковые кнопки «−» и «+».','blocks.cjs · counter'],
 [shop('contact','Формы'),'Общие поля электронной почты, подтверждение и возврат к форме.','blocks.cjs · email, confirm']
])}
<h2>Палитра</h2>
<div class="samples"><span><i style="background:#5dccb8"></i>Принт <code>#5DCCB8</code></span><span><i style="background:#0a1412"></i>Ткань <code>#0A1412</code></span></div>
<p>Открой ${shop('home','главную')} и нажми <b>Colours</b>. Выбери Utility Mint, Corporate Blue или введи два HEX-кода. Для текста нужен тёмный цвет. Reset возвращает настройки проекта. Выбор сохраняется локально.</p>
<p>Нажми <b>Copy CSS</b> и замени блок <code>:root</code> в <code>assets/palette.css</code>. Фото товаров сохранят свои цвета. Чтобы скрыть выбор палитры от покупателей, в <code>source/layout.cjs</code> переключи <code>showColours</code> на <code>false</code> и пересобери HTML.</p>
<h2>Файлы проекта</h2>
<p>Из корня распакованного архива запусти <code>npm run build</code>. Пакеты устанавливать не нужно. Изменения в готовых HTML перезапишутся при сборке, поэтому правь шаблоны в <code>source/</code>.</p>
${table(['Файл','Что меняет'],[
 ['source/catalogue.cjs','Названия, пути и 12 комбинаций цвета и профиля.'],
 ['source/letter.cjs','Английский текст письма, подпись, иллюстрация бейджа и отделы RAD, RKD, SOB.'],
 ['site.json','Видеоблок на главной. Вставь ссылку YouTube в video.url или задай video.enabled = false для скрытия.'],
 ['source/video.cjs','Карточка, мини-плеер и отдельная страница Humon TV.'],
 ['source/home.cjs','Главная, баннер и порядок блоков.'],
 ['source/pages.cjs','Каталог, поиск, справочные страницы и корзина.'],
 ['assets/style.css','Сетка, шрифты, состояния элементов и адаптация под телефон.'],
 ['assets/palette.js','Настройки палитры в браузере и проверка тёмного цвета.'],
 ['assets/demo.js','Фильтры, галереи, поиск и демонстрационные формы. Реальные покупки должен обрабатывать магазин.']
])}`;
const deploy=`
<h1>Перенос на Big Cartel</h1>
<p class="intro">Я бы оставил магазин на Big Cartel и сначала проверил одну карточку с реальными данными в предпросмотре. Для дизайна Corporate базовых возможностей платной темы должно хватить.</p>
<p class="aside">Архив содержит статическую демоверсию. В Big Cartel потребуется адаптация под Liquid. Доступ к админке и тариф Humon не проверялись.</p>
<h2>Порядок работ</h2>
${table(['Этап','Что делаем','Как проверяем'],[
 ['1. Резервная копия','Проверяем Platinum или Diamond. В Shop designer → Code → Advanced template code скачиваем код темы. Сохраняем отдельно Integration Code и собственный CSS.','Файлы текущей версии сохранены в Git. Известно, как вернуть старую тему.'],
 ['2. Пробная карточка','Переносим шапку и подвал в Layout. Сохраняем head_content и page_content. Переносим палитру в Custom CSS. Проверяем шаблон Product на колёсах и сумке.','На телефоне всё помещается. Фото, цена, варианты и статусы берутся из магазина. Существующие URL работают.'],
 ['3. Витрина','Собираем Home, Products и поиск из каталога. Профили связываем через данные товаров или категории. Shape Guide и CEO Letter оформляем отдельными страницами.','Фильтры учитывают все страницы каталога. Скрытые товары не отображаются.'],
 ['4. Покупка','Возвращаем штатные формы Big Cartel для товара, корзины и контактов. Исключаем тестовые обработчики, редактор цветов и noindex с публичной витрины.','Проверяем наличие, количество, удаление, валюту, форму контактов и переход к штатному checkout. Реальный заказ без согласования не создаём.'],
 ['5. Публикация','Согласуем доставку, возвраты, контакт, изображения и тексты. Проверяем черновик. После согласования публикуем через Shop designer.','Проверяем старые ссылки и путь от каталога до оформления на телефоне и компьютере.']
])}
<h2>Ограничения</h2>
<p>Checkout остаётся у Big Cartel. Для баннера и отдельных файлов JS нужен внешний хостинг либо встроенный код. Изменения в Advanced template code нужно сохранять до смены или обновления темы. Форму Notify me публикуем только при наличии работающего сервиса уведомлений.</p>
<p>Оценка для одного разработчика при готовых материалах — 4–8 часов на проверку шаблона, ориентировочно 3–5 рабочих дней на перенос и тесты вместе с проверкой. Сложная автоматизация уведомлений в оценку не входит.</p>
<h2>Когда менять платформу</h2>
${table(['Вариант','Когда выбрать','Что учитывать'],[
 ['Big Cartel','Нужен фирменный дизайн витрины и устраивает стандартная оплата.','Сохраняются текущий каталог и процессы. Возможности редактора зависят от тарифа.'],
 ['Shopify','Владелец хочет сам переставлять блоки и менять параметры темы в визуальном редакторе.','Нужно перенести товары и перенастроить магазин. У checkout свои ограничения.'],
 ['WooCommerce','Критично менять структуру оформления заказа и контролировать размещение сайта.','Больше свободы и больше работы по хостингу, обновлениям и совместимости расширений.']
])}
<h2>Официальная документация</h2>
<p class="sources">${doc('https://www.bigcartel.com/resources/help/article/how-to-edit-your-theme-code','Big Cartel · редактор и тарифы')}${doc('https://developers.bigcartel.com/api/themes','Big Cartel · Liquid')}${doc('https://www.bigcartel.com/resources/help/article/back-up-your-theme','Копия темы')}${doc('https://www.bigcartel.com/resources/help/article/how-to-add-custom-pages','Свои страницы')}${doc('https://shopify.dev/docs/storefronts/themes/architecture/settings','Настройки Shopify')}${doc('https://help.shopify.com/en/manual/checkout-settings/customize-checkout-configurations','Checkout Shopify')}${doc('https://woocommerce.com/document/woocommerce-store-editing/the-editor/','Редактор WooCommerce')}</p>`;
const sections=[['structure','Карта страниц',map],['elements','Общие элементы',components],['deploy','Big Cartel',deploy]];
module.exports=Object.fromEntries(sections.map(([id,title,html])=>[id+'.html',{skin:'guide',page:'guide',title:title+' — Humon',body:`<div class="manual"><header><a class="brand" href="structure.html"><span class="brand-orb"></span><b>HUMON INDUSTRIES</b></a>${shop('home','Открыть витрину →')}</header><nav>${sections.map(([key,label])=>`<a href="${key}.html" ${id===key?'aria-current="page"':''}>${label}</a>`).join('')}</nav><main>${html}</main><footer>Humon Industries · Corporate <a href="${id}.html" data-top>Наверх ↑</a></footer></div>`}]));
