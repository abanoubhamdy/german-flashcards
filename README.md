# German Flashcards

**Live app:** https://abanoubhamdy.github.io/german-flashcards/

[English](#english) | [العربية](#العربية)

---

## English

A small flashcard app for the German lessons on my channel. Each lesson has three
German phrases with the Arabic meaning and how to say them in Arabic letters. You
see the German phrase, tap the card to flip it, and mark it as known when you are
sure of it. Your progress is saved in the browser, so you can close the tab and
come back later.

![Lesson list](docs/home.png)

### What it does

- 17 lessons, 3 cards each, 51 cards in total.
- Tap a card to flip between the German phrase and the Arabic meaning with the
  transliteration.
- Mark a card as known. It stays known after a reload, and you can undo it.
- A progress bar on the home screen shows how many cards you know overall, and
  each lesson shows its own count.
- Right to left Arabic sits next to left to right German, each with the right
  direction and font.
- Works with no internet after the first visit, and there is no backend and no
  account.

| Card front | Card back |
| --- | --- |
| ![Card front](docs/card-front.png) | ![Card back](docs/card-back.png) |

### Run it locally

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # 9 tests
npm run lint
npm run build    # production build into dist/
```

### Project structure

```
src/
  App.jsx                    the screen switch: lesson list or one lesson
  main.jsx                   mounts React, registers the service worker
  data/lessons.js            all 17 lessons and their cards, plain JavaScript objects
  hooks/useLocalStorage.js   useState that also saves to localStorage
  hooks/useProgress.js       the progress state and the actions that change it
  lib/progress.js            pure functions: isKnown, setKnown, knownInLesson, ...
  components/LessonList.jsx  the home screen
  components/StudyView.jsx   one lesson: card counter, flip, mark known, next
  components/Flashcard.jsx   one card, two faces, no state of its own
  components/ProgressBar.jsx a small bar with the numbers
```

### The React decisions, in plain words

**One place decides which screen is shown.** `App` keeps `openLesson`. If it is
`null` you get the lesson list, otherwise you get `StudyView` for that lesson. No
router library, just one piece of state and a small `useEffect` that listens to
`hashchange` so the browser back button works and a lesson can be opened from a
link such as `#/lesson/3`.

**Data comes in as props, state stays as low as possible.** The lessons are a
plain array in `src/data/lessons.js`. `App` passes it down. Whether a card is
flipped belongs to `StudyView`, because nothing outside that screen needs it.
Which cards you know belongs to the hook, because the list screen and the study
screen both need it.

**A custom hook for localStorage.** `useLocalStorage` looks like `useState`, but
it reads the saved value once (lazily, inside `useState(() => ...)`) and writes it
back inside a `useEffect`. The write is a side effect, and effects are the right
place for side effects. Every `try/catch` is there because storage can be
disabled or full, and the app should still work when it is.

**Progress is one flat object.** `{ "1:0": true, "3:2": true }` means lesson 1
card 0 and lesson 3 card 2 are known. Counting a lesson is a small loop over its
cards, and undoing a card is `delete`. It also survives new lessons being added,
because nothing about the shape changes.

**The hard part is kept out of the components.** `src/lib/progress.js` has only
pure functions: same input, same output, no React. That is why the tests for it
are short and fast, and why `setKnown` returns a new object instead of changing
the old one, which is what React expects from state updates.

**Right to left is per element, not global.** The Arabic spans carry `dir="rtl"`
and `lang="ar"`, and the German ones carry `dir="ltr"` and `lang="de"`. Flipping
the whole page to RTL would put the German in a right to left layout and break the
punctuation at the end of the phrase.

**Offline is a service worker, not a library.** `public/sw.js` caches the app
files on the first visit and answers from the cache first. The app never calls an
API, so once the files are cached there is nothing else it needs.

**The flip is CSS.** The card is one `button` with two faces, `backface-visibility:
hidden` and a `rotateY` on the inner wrapper. React only stores the boolean.

### Tests

`npm test` runs Vitest with jsdom:

- `src/lib/progress.test.js` covers marking, undoing, counting and clearing a
  lesson.
- `src/components/Flashcard.test.jsx` checks that both sides are rendered, that
  clicking calls the flip handler, and that the Arabic side is marked `rtl`.
- `src/App.test.jsx` opens a lesson, marks a card, remounts the app and checks the
  card is still known.

### Deploy

The build output is published to the `gh-pages` branch:

```bash
npm run deploy
```

`vite.config.js` sets `base: '/german-flashcards/'` because GitHub Pages serves the
site from a subfolder of the domain.

### The data

Lessons 1 to 17 are the ones already published on my channel. Each card is
`{ de, ar, tr }`: the German phrase, the Arabic meaning, and the Arabic
transliteration. They live in `src/data/lessons.js` and nothing else in the app
knows where they come from.

### Licence

MIT. See [LICENSE](LICENSE).

---

## العربية

تطبيق كروت مراجعة صغير لدروس الألماني اللي على القناة. كل درس فيه تلات جمل بالألماني
مع المعنى بالعربي والنطق بالحروف العربية. تشوف الجملة بالألماني، تدوس على الكارت
يتقلب، وتعلّمه "عرفتها" لما تبقى واثق فيها. تقدمك بيتحفظ في المتصفح، فتقدر تقفل
الصفحة وترجع تكمل بعدين.

![قائمة الدروس](docs/home.png)

### بيعمل إيه

- ١٧ درس، ٣ كروت لكل درس، ٥١ كارت في المجموع.
- تدوس على الكارت يتقلب بين الجملة الألمانية والمعنى العربي مع النطق.
- تعلّم الكارت إنك عرفته، ويفضل محفوظ بعد ما تعمل تحديث للصفحة، وتقدر ترجع تلغي.
- شريط تقدم في الصفحة الرئيسية يوريك كام كارت عرفت من الإجمالي، وكل درس بيوري عدده.
- العربي من اليمين للشمال جنب الألماني من الشمال لليمين، وكل واحد باتجاهه وخطه.
- بيشتغل من غير إنترنت بعد أول زيارة، ومفيش سيرفر ومفيش حساب.

| وش الكارت | ضهر الكارت |
| --- | --- |
| ![وش الكارت](docs/card-front.png) | ![ضهر الكارت](docs/card-back.png) |

### تشغيله عندك

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # ٩ اختبارات
npm run lint
npm run build    # يبني نسخة الإنتاج في dist/
```

### قرارات React بكلام بسيط

**مكان واحد بيقرر أنهي شاشة تظهر.** `App` شايل `openLesson`. لو قيمته `null`
تظهر قائمة الدروس، غير كده تظهر شاشة الدرس. من غير مكتبة راوتر، بس حالة واحدة
و`useEffect` صغير بيسمع على `hashchange` عشان زرار الرجوع في المتصفح يشتغل،
وتقدر تفتح درس من لينك زي `#/lesson/3`.

**البيانات بتوصل كـ props والحالة بتفضل في أقرب مكان ليها.** الدروس مصفوفة عادية
في `src/data/lessons.js` و`App` بينزلها. إن الكارت متقلب ولا لأ دي حالة خاصة
بشاشة الدرس، فمكانها في `StudyView`. إن الكارت معروف دي محتاجة في الشاشتين،
فمكانها في الهوك.

**هوك مخصص لـ localStorage.** `useLocalStorage` شبه `useState`، بس بيقرا القيمة
المحفوظة مرة واحدة (بشكل lazy جوه `useState(() => ...)`) وبيكتبها في `useEffect`.
الكتابة side effect، والـ effect هو المكان الصح للـ side effects. كل `try/catch`
موجود لأن التخزين ممكن يكون مقفول أو مليان، والتطبيق لازم يشتغل برضه.

**التقدم كائن واحد مسطح.** `{ "1:0": true }` معناها الدرس الأول كارت صفر معروف.
عدّ كروت الدرس لوب صغير، والإلغاء `delete`. وكمان بيستحمل إضافة دروس جديدة من غير
ما شكل البيانات يتغير.

**الجزء الصعب بره الكومبوننتس.** `src/lib/progress.js` فيه دوال نقية بس: نفس
المدخل نفس المخرج، ومفيش React. عشان كده اختباراته قصيرة وسريعة، وعشان كده
`setKnown` بيرجع كائن جديد بدل ما يعدل القديم، وده اللي React بيستناه.

**الاتجاه لكل عنصر مش للصفحة كلها.** العناصر العربية عليها `dir="rtl"` و`lang="ar"`،
والألمانية عليها `dir="ltr"` و`lang="de"`. لو قلبت الصفحة كلها لـ RTL كان الألماني
هيبقى في تخطيط من اليمين للشمال وعلامات الترقيم في آخر الجملة هتبوظ.

**العمل أوفلاين بـ service worker مش بمكتبة.** `public/sw.js` بيحفظ ملفات التطبيق
في أول زيارة وبيرد من الكاش الأول. التطبيق مش بينادي على أي API، فبعد ما الملفات
تتحفظ مفيش حاجة تانية محتاجها.

**القلب بـ CSS.** الكارت زرار واحد بوشين، `backface-visibility: hidden` و`rotateY`
على الغلاف الداخلي. React بيخزن boolean بس.

### النشر

نسخة البناء بتتنشر على فرع `gh-pages`:

```bash
npm run deploy
```

وفي `vite.config.js` فيه `base: '/german-flashcards/'` لأن GitHub Pages بيقدم الموقع
من فولدر جوه الدومين.

### البيانات

الدروس من ١ لـ ١٧ هي اللي اتنشرت على القناة. كل كارت `{ de, ar, tr }`: الجملة
بالألماني، المعنى بالعربي، والنطق بالحروف العربية. مكانهم `src/data/lessons.js`
ومفيش حاجة تانية في التطبيق عارفة هم جايين منين.

### الترخيص

MIT. شوف [LICENSE](LICENSE).
