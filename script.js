/* =========================================
   DARK MODE
========================================= */

const darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        darkModeBtn.textContent = "☀️";

        localStorage.setItem("darkMode", "true");

    } else {

        darkModeBtn.textContent = "🌙";

        localStorage.setItem("darkMode", "false");

    }

});


if (localStorage.getItem("darkMode") === "true") {

    document.body.classList.add("dark");

    darkModeBtn.textContent = "☀️";

}


/* =========================================
   ADHKAR
========================================= */

const adhkar = {

    morning: [

        {
            text: "أصبحنا وأصبح الملك لله",
            count: "مرة واحدة"
        },

        {
            text: "سبحان الله وبحمده",
            count: "100 مرة"
        },

        {
            text: "اللهم بك أصبحنا وبك أمسينا",
            count: "مرة واحدة"
        }

    ],

    evening: [

        {
            text: "أمسينا وأمسى الملك لله",
            count: "مرة واحدة"
        },

        {
            text: "سبحان الله وبحمده",
            count: "100 مرة"
        },

        {
            text: "اللهم بك أمسينا وبك أصبحنا",
            count: "مرة واحدة"
        }

    ],

    sleep: [

        {
            text: "باسمك اللهم أموت وأحيا",
            count: "مرة واحدة"
        },

        {
            text: "قراءة آية الكرسي قبل النوم",
            count: "مرة"
        }

    ],

    afterPrayer: [

        {
            text: "أستغفر الله",
            count: "3 مرات"
        },

        {
            text: "اللهم أنت السلام ومنك السلام",
            count: "مرة واحدة"
        },

        {
            text: "سبحان الله والحمد لله والله أكبر",
            count: "33 مرة"
        }

    ]

};


/* =========================================
   SHOW DHIKR
========================================= */

function showDhikr(type) {

    const container = document.getElementById("dhikrContainer");

    const list = adhkar[type];

    container.innerHTML = "";

    list.forEach(function (dhikr) {

        const card = document.createElement("div");

        card.className = "dhikr-card";

        card.innerHTML = `

            <span class="dhikr-decoration">﷽</span>

            <p>
                ${dhikr.text}
            </p>

            <div class="dhikr-count">
                ${dhikr.count}
            </div>

        `;

        container.appendChild(card);

    });

}


/* =========================================
   TASBEEH
========================================= */

let counter = 0;

function increaseCounter() {

    counter++;

    document.getElementById("counter").textContent = counter;

}

function resetCounter() {

    counter = 0;

    document.getElementById("counter").textContent = counter;

}


/* =========================================
   DAILY DHIKR
========================================= */

const dailyDhikr = [

    "فاذكروني أذكركم",

    "سبحان الله وبحمده",

    "لا إله إلا الله",

    "الحمد لله",

    "الله أكبر",

    "أستغفر الله",

    "اللهم صل وسلم على نبينا محمد ﷺ"

];


function newDhikr() {

    const randomIndex =
        Math.floor(Math.random() * dailyDhikr.length);

    document.getElementById("dailyDhikr").textContent =
        dailyDhikr[randomIndex];

}


/* =========================================
   SEARCH
========================================= */

const searchData = [

    {
        title: "القرآن الكريم",
        text: "القرآن الكريم كتاب الله تعالى، وهو هداية للمؤمنين."
    },

    {
        title: "محمد ﷺ",
        text: "خاتم الأنبياء والمرسلين، أرسله الله رحمة للعالمين."
    },

    {
        title: "آدم عليه السلام",
        text: "أول البشر وأول الأنبياء."
    },

    {
        title: "نوح عليه السلام",
        text: "دعا قومه إلى عبادة الله وحده وصبر على دعوته."
    },

    {
        title: "إبراهيم عليه السلام",
        text: "من أولي العزم من الرسل، دعا إلى التوحيد."
    },

    {
        title: "أبو بكر الصديق",
        text: "أول الخلفاء الراشدين وصاحب رسول الله ﷺ."
    },

    {
        title: "عمر بن الخطاب",
        text: "ثاني الخلفاء الراشدين واشتهر بالعدل."
    },

    {
        title: "عثمان بن عفان",
        text: "ثالث الخلفاء الراشدين وعرف بالحياء والكرم."
    },

    {
        title: "علي بن أبي طالب",
        text: "رابع الخلفاء الراشدين وابن عم النبي ﷺ."
    },

    {
        title: "الشيخ الشعراوي",
        text: "من أشهر علماء التفسير والدعوة في العصر الحديث."
    },

    {
        title: "الإمام النووي",
        text: "من كبار علماء الحديث والفقه وصاحب رياض الصالحين."
    },

    {
        title: "الإمام البخاري",
        text: "من أعلام علماء الحديث وصاحب صحيح البخاري."
    },

    {
        title: "الأذكار",
        text: "أذكار الصباح والمساء والنوم وبعد الصلاة."
    },

    {
        title: "الأحاديث النبوية",
        text: "مختارات من السنة النبوية."
    }

];


function searchContent() {

    const input =
        document.getElementById("searchInput").value
        .trim()
        .toLowerCase();

    const results =
        document.getElementById("searchResults");

    results.innerHTML = "";

    if (input === "") {

        results.innerHTML = `
            <div class="search-result">
                من فضلك اكتب كلمة للبحث.
            </div>
        `;

        return;

    }


    const matches = searchData.filter(function(item) {

        return (

            item.title.toLowerCase().includes(input) ||

            item.text.toLowerCase().includes(input)

        );

    });


    if (matches.length === 0) {

        results.innerHTML = `
            <div class="search-result">
                لم نجد نتائج مطابقة لبحثك.
            </div>
        `;

        return;

    }


    matches.forEach(function(item) {

        const result = document.createElement("div");

        result.className = "search-result";

        result.innerHTML = `

            <h3>${item.title}</h3>

            <p>
                ${item.text}
            </p>

        `;

        results.appendChild(result);

    });

}


/* =========================================
   ENTER SEARCH
========================================= */

document
    .getElementById("searchInput")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            searchContent();

        }

    });


/* =========================================
   SCROLL ANIMATION
========================================= */

const cards =
    document.querySelectorAll(
        ".category-card, .quran-card, .hadith-card, .person-card, .scholar-card"
    );


const observer = new IntersectionObserver(

    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform =
                    "translateY(0)";

            }

        });

    },

    {
        threshold: 0.1
    }

);


cards.forEach(function(card) {

    card.style.opacity = "0";

    card.style.transform = "translateY(25px)";

    card.style.transition = "0.6s ease";

    observer.observe(card);

})