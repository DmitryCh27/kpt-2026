(() => {
      const items = [
  {"title": "Пение дюн", "description": "Всё в природе находится в постоянном движении, даже то, что кажется неподвижным. Песчаные дюны рождаются, перемещаются и исчезают, оставляя после себя лишь звучание. Их песня — напоминание о мимолётности мгновения и бесконечности природного цикла.", "cover": "assets/penie-dyun-1.jpg", "href": "penie-dyun.html"},
  {"title": "Distorted", "description": "В какой-то момент отражение перестает быть узнаваемым. Вместо живого тела в зеркале остаются лишь сомнения, тревога и чужие ожидания. Но в осыпавшемся стекле больше некому диктовать, как выглядеть.", "cover": "assets/distorted-1.jpg", "href": "distorted.html"},
  {"title": "Распускаюсь", "description": "Внутри каждой девушки живут разные состояния, переплетаясь между собой, словно пряди в косе. За дерзостью скрывается нежность, а за уверенностью — желание быть свободной и чувственной. Это история о внутреннем раскрытии, принятии себя и поиске собственной женственности.", "cover": "assets/raspuskayus-1.jpg", "href": "raspuskayus.html"},
  {"title": "Affection", "description": "Он был не просто дорог ей — он стал частью её тишины: без него тишина становилась…", "cover": "assets/affection-1.jpg", "href": "affection.html"},
  {"title": "Водить за нос", "description": "Говорят, доверчивость дорого стоит. Но ещё дороже обходится уверенность в том, что ты здесь самый хитрый", "cover": "assets/vodit-za-nos-1.jpg", "href": "vodit-za-nos.html"},
  {"title": "Fatum necesse est", "description": "Старшая сестра смиряется с ролью супруги. Младшая же отчаянно сопротивляется навязанному ей выбору, слыша одни и те же фразы: «Так надо», «Прими свой долг». Эти слова звучат как приговор, и с каждым разом ей всё труднее принять свой путь. В какой-то момент сил на сопротивление просто не остаётся.", "cover": "assets/fatum-necesse-est-1.jpg", "href": "fatum-necesse-est.html"},
  {"title": "Павлинья страсть", "description": "В испанском танце веер превращается в пышный павлиний хвост. Танцовщица раскрывает его, кружится и с гордостью демонстрирует свою красоту, ожидая восхищения. Но вокруг — тишина и равнодушие. Не получая желанной реакции, она танцует ещё ярче и страстнее, словно пытаясь доказать всем: «Посмотрите на меня!»", "cover": "assets/pavlinya-strast-1.jpg", "href": "pavlinya-strast.html"},
  {"title": "На утро", "description": "Невеста — это только вход, а дальше — быт и труд, Но если с песней убирать — и грязь тебе не суд!", "cover": "assets/na-utro-1.jpg", "href": "na-utro.html"},
  {"title": "Hip-hop school", "description": "Три эпохи, три разных стиля и своя история в каждом движении. Хип-хоп меняется вместе со временем, но сохраняет свою главную особенность — свободу быть собой.", "cover": "assets/hip-hop-school-1.jpg", "href": "hip-hop-school.html"},
  {"title": "Уютная неподвижность", "description": "Всё имеет своё место. Всё укрыто, сохранено и защищено от времени. Здесь тихо, спокойно и привычно. Но иногда даже самое неподвижное стремится к жизни. Однажды появляется желание сбросить покров, выйти за пределы привычной формы и почувствовать свободу. Но всегда ли мы готовы к тому, о чём так долго мечтали?", "cover": "assets/uyutnaya-nepodvizhnost-1.jpg", "href": "uyutnaya-nepodvizhnost.html"},
  {"title": "За пределами роли", "description": "На первый взгляд перед нами обычный человек, выполняющий свою повседневную работу. Но постепенно за привычными движениями и рабочей одеждой раскрывается совершенно другая сторона его личности. Через танец герой показывает, что за каждой профессией стоит человек со своим характером, эмоциями и внутренним миром. Ведь нельзя судить о человеке только по тому, кем он работает.", "cover": "assets/za-predelami-roli-1.jpg", "href": "za-predelami-roli.html"},
  {"title": "Бизики", "description": "Двигайся на изиках 😎", "cover": "assets/biziki-1.jpg", "href": "biziki.html"},
  {"title": "Не разлей вода", "description": "Даже самые красивые и качественные вещи лучше не оставлять без присмотра", "cover": "assets/ne-razley-voda-1.jpg", "href": "ne-razley-voda.html"},
  {"title": "Диско-диверсия", "description": "Погружение в атмосферу легендарных диско-вечеринок 70-х годов, где царят блеск, музыка и безудержная энергия танцопола. Однако танцевальная диверсия нарушает ход вечеринки, превращая её в яркий непредсказуемый вихрь танца, свободы и самовыражения.", "cover": "assets/disko-diversiya-1.jpg", "href": "disko-diversiya.html"},
  {"title": "Иное", "description": "Столкновение с чем-то незнакомым становится началом внутреннего преображения. То, что сначала кажется чужим и непонятным, постепенно проникает в привычный мир, нарушая его границы. Попытки сопротивления сменяются принятием, а борьба с неизвестным - осознанием того, что оно уже стало частью тебя. Иное больше не кажется чужим. Оно меняет тебя.", "cover": "assets/inoe-1.jpg", "href": "inoe.html"},
  {"title": "Stillhet", "description": "Современная хореографическая постановка, вдохновлённая суровой красотой Скандинавии. Пластика, сильные прогибы и динамичные переходы рисуют образы леса, воды, песчаных берегов и северного ветра. Номер без сюжета: он строится на эмоциях, свободе и лёгкости, на единении человека с природой. Идея в том, чтобы средствами танца показать красоту и силу окружающего мира.", "cover": "assets/stillhet-1.jpg", "href": "stillhet.html"},
  {"title": "Паразит", "description": "Человек уверен, что полностью контролирует свои поступки, однако его истинная сущность давно вышла из-под контроля. Низменные желания постепенно подчиняют себе разум, превращая его в заложника собственных пороков. Теперь уже не человек управляет паразитом - паразит управляет человеком.", "cover": "assets/parazit-1.jpg", "href": "parazit.html"},
  {"title": "Картонные страсти", "description": "У любви есть тот, кто держит нити", "cover": "assets/kartonnye-strasti-1.jpg", "href": "kartonnye-strasti.html"},
  {"title": "Кошки-мышки", "description": "«Кошки-мышки» — весёлый детский танец по мотивам старой игры-автомата, где нужно бить молотком по выскакивающим кротам. Здесь не просто ходят по кругу: мышки резко выскакивают из норок, а кошки ловят момент и «стучат» в такт музыке.", "cover": "assets/koshki-myshki-1.jpg", "href": "koshki-myshki.html"},
  {"title": "РУКИ В ВОЗДУХ!", "description": "Одна ночь. Один дом. Слишком много соблазнов. Уверенный в себе парень устраивает закрытую вечеринку, собирая под одной крышей самых ярких друзей. Но появление эффектной незнакомки меняет атмосферу вечера, превращая обычную тусовку в игру взглядов, флирта и провокаций. Музыка становится громче, движения — дерзче, а градус безумия растёт с каждой минутой. Здесь каждый хочет быть в центре внимания, каждый готов показать свой характер, и никто не собирается уходить до рассвета. Добро пожаловать на вечеринку, о которой будут говорить.", "cover": "assets/ruki-v-vozduh-1.jpg", "href": "ruki-v-vozduh.html"},
  {"title": "Благодарность руководителю", "description": "Спасибо Абдрахимовой Энже Альбертовне за помощь и поддержку.", "href": "blagodarnost.html", "type": "thanks"}
];


      const TOTAL = items.length;
      const SHOW_COUNT = 20;

      const track = document.querySelector(".cf-track");
      const stage = document.querySelector(".cf-stage");
      const dotsRoot = document.querySelector(".cf-dots");
      const capNum = document.querySelector(".cf-caption__num");
      const capTitle = document.querySelector(".cf-caption__title");
      const capDesc = document.querySelector(".cf-caption__desc");
      const capCta = document.querySelector(".cf-caption__cta");
      const pad = (n) => String(n).padStart(2, "0");
      let active = 0;

      items.forEach((item, i) => {
        const slide = document.createElement("div");
        slide.className = "cf-slide";
        slide.setAttribute("role", "group");
        slide.setAttribute("aria-label", `${i + 1} из ${TOTAL}: ${item.title}`);
        if (item.type === "thanks") {
          slide.classList.add("cf-slide--thanks");
          slide.innerHTML = `
            <div class="cf-thanks">
              <span class="cf-thanks__icon">✦</span>
              <span class="cf-thanks__big">Спасибо</span>
              <span class="cf-thanks__sub">руководителю</span>
            </div>
            <div class="cf-slide__top">
              <span class="cf-slide__num"></span>
              <span class="badge badge--thanks">Спасибо</span>
            </div>
            <h3 class="cf-slide__title">${item.title}</h3>
          `;
        } else {
          slide.innerHTML = `
            <div class="cf-slide__media">
              <div class="cf-slide__bg" style="background-image: url('${item.cover}')"></div>
              <img src="${item.cover}" alt="" decoding="async">
            </div>
            <div class="cf-slide__top">
              <span class="cf-slide__num">№ ${pad(i + 1)}</span>
              <span class="badge badge--ready">Смотреть</span>
            </div>
            <h3 class="cf-slide__title">${item.title}</h3>
          `;
        }
        slide.addEventListener("click", () => {
          if (dragMoved) return;
          if (i === active) {
            openShow(item.href);
          } else {
            setActive(i);
          }
        });
        track.append(slide);

        const dot = document.createElement("button");
        dot.className = "cf-dot";
        dot.type = "button";
        dot.setAttribute("aria-label", `Показать: ${item.title}`);
        dot.addEventListener("click", () => setActive(i));
        dotsRoot.append(dot);
      });

      const slides = [...track.querySelectorAll(".cf-slide")];
      const dots = [...dotsRoot.querySelectorAll(".cf-dot")];

      function setActive(index) {
        active = (index + TOTAL) % TOTAL;
        slides.forEach((slide, i) => {
          let offset = (i - active + TOTAL) % TOTAL;
          if (offset > TOTAL / 2) offset -= TOTAL;
          slide.setAttribute("aria-hidden", String(offset !== 0));
          slide.classList.remove("is-active", "is-prev", "is-next", "is-prev-2", "is-next-2");
          if (offset === 0) slide.classList.add("is-active");
          else if (offset === -1) slide.classList.add("is-prev");
          else if (offset === 1) slide.classList.add("is-next");
          else if (offset === -2) slide.classList.add("is-prev-2");
          else if (offset === 2) slide.classList.add("is-next-2");
        });
        dots.forEach((dot, i) => {
          dot.classList.toggle("is-active", i === active);
          dot.setAttribute("aria-current", String(i === active));
        });

        const item = items[active];
        capNum.textContent = item.type === "thanks" ? "Благодарность" : `№ ${pad(active + 1)} / ${SHOW_COUNT}`;
        capTitle.textContent = item.title;
        capDesc.textContent = item.description;
        capCta.href = item.href;
        capCta.textContent = item.type === "thanks" ? "Перейти →" : "Открыть постановку →";
      }

      document.querySelector(".cf-arrow--prev").addEventListener("click", () => setActive(active - 1));
      document.querySelector(".cf-arrow--next").addEventListener("click", () => setActive(active + 1));

      stage.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") { e.preventDefault(); setActive(active - 1); }
        if (e.key === "ArrowRight") { e.preventDefault(); setActive(active + 1); }
        if (e.key === "Enter") openShow(items[active].href);
      });

      let dragStartX = 0;
      let dragMoved = false;
      let dragging = false;

      stage.addEventListener("pointerdown", (e) => {
        dragging = true;
        dragMoved = false;
        dragStartX = e.clientX;
      });
      stage.addEventListener("pointermove", (e) => {
        if (dragging && Math.abs(e.clientX - dragStartX) > 8) dragMoved = true;
      });
      window.addEventListener("pointerup", (e) => {
        if (!dragging) return;
        dragging = false;
        const delta = e.clientX - dragStartX;
        if (Math.abs(delta) > 45) setActive(active + (delta < 0 ? 1 : -1));
      });

      stage.addEventListener("pointercancel", () => { dragging = false; });

      function openShow(href) {
        try { sessionStorage.setItem("kpt_2026_12_22_lastShow", href); } catch (e) {}
        window.location.href = href;
      }

      capCta.addEventListener("click", () => {
        const item = items[active];
        if (item.href) {
          try { sessionStorage.setItem("kpt_2026_12_22_lastShow", item.href); } catch (e) {}
        }
      });

      let startIndex = 0;
      try {
        const last = sessionStorage.getItem("kpt_2026_12_22_lastShow");
        if (last) {
          const idx = items.findIndex((it) => it.href === last);
          if (idx >= 0) startIndex = idx;
          sessionStorage.removeItem("kpt_2026_12_22_lastShow");
        }
      } catch (e) {}

      setActive(startIndex);
      document.querySelector(".coverflow").hidden = false;
      document.querySelector(".cf-caption").hidden = false;

      if (startIndex > 0) {
        const jumpToShows = () => {
          document.getElementById("shows").scrollIntoView({ behavior: "instant" });
        };
        window.requestAnimationFrame(jumpToShows);
        if (document.readyState === "complete") jumpToShows();
        else window.addEventListener("load", jumpToShows);
      }

})();
