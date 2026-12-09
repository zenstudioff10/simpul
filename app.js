const STORAGE_KEY = 'simpulData';
const REMIND_DAYS = 30;
const MAX_REMINDER = 40;
const DIAL_STEP = 38;
const DIAL_RADIUS = 100;
const DIAL_WAIT = 600;
const SWIPE_DISTANCE = 30;
const DATE_DIGIT = 2;
const INITIAL_LENGTH = 2;
const TAG_SCORE = 3;
const NOTE_SCORE = 2;
const NAME_SCORE = 2;
const JOURNAL_SCORE = 1;
const JOB_SCORE = 1;
const JOURNAL_ROWS = 3;
const JSON_SPACE = 2;
const RESTART_DELAY = 10;
const NEVER_DAYS = 999;
const DAY_MS = 86400000;
const COUNTRY_CODE = '62';
const QUICK_JOURNAL = 'Sudah disapa.';
const CHAIN_HINT = 'Arahkan kursor ke satu orang untuk melihat jalur perkenalannya.';
const CLOSE_TEXT = ['', 'Baru kenal', 'Kenal baik', 'Dekat'];
const DAY_NAME = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const FULL_MONTH = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const WEEK_DAYS = 7;
const MONTH_NAME = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const TAG_COLOR = ['#2f4fb5', '#d9412b', '#1b1b1f', '#1f7a5a', '#6b6862', '#8a5a2b', '#c46a1b'];
const OLD_TAG_COLOR = ['#2a9d8f', '#1f6f66', '#14213d', '#3d5a80', '#7a8ca3', '#ff6b4a', '#a67f3a', '#7a5536', '#0f1c2e', '#2c3e5c', '#8a7a62', '#5c3d24', '#c19a4b', '#d4b17a', '#9fb3d1', '#b5a993', '#e0c9a6', '#c08a5c'];
const STATUS_TEXT = {
    'prospek': 'Prospek',
    'tertarik': 'Tertarik',
    'klien': 'Klien',
};
const PHOTO_SIZE = '?w=200&h=200&fit=crop&crop=faces&q=75';
const SAMPLE_PHOTO = {
    'k1': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
    'k2': 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2',
    'k3': 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7',
    'k4': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb',
    'k5': 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6',
    'k6': 'https://images.unsplash.com/photo-1548142813-c348350df52b',
    'k7': 'https://images.unsplash.com/photo-1618077360395-f3068be8e001',
    'k8': 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e',
    'k9': 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d',
    'k10': 'https://images.unsplash.com/photo-1557862921-37829c790f19',
};

let appData = null;
let currentTag = '';
let searchText = '';
let currentStatus = '';
let openedContact = '';
let editingContact = '';
let chosenColor = TAG_COLOR[0];
let currentView = 'kenalan';
let dialBusy = false;
let touchStartX = 0;
let suggestIndex = 0;

function makeSampleData() {
    return {
        tags: [
            { id: 'tLiburan', name: 'liburan', color: '#d9412b' },
            { id: 'tProperti', name: 'properti', color: '#2f4fb5' },
            { id: 'tKuliner', name: 'kuliner', color: '#1f7a5a' },
            { id: 'tUsaha', name: 'pemilik usaha', color: '#1b1b1f' },
            { id: 'tGolf', name: 'golf', color: '#8a5a2b' },
            { id: 'tKesehatan', name: 'kesehatan', color: '#6b6862' },
            { id: 'tPadel', name: 'padel', color: '#c46a1b' },
        ],
        contacts: [
            {
                id: 'k1', name: 'Dimas Saputra', job: 'Manajer bank', city: 'Jakarta', phone: '0812 3345 1100',
                via: '', closeness: 3, status: 'klien', tags: ['tGolf', 'tProperti', 'tPadel'],
                notes: 'Teman kuliah. Main golf tiap Sabtu pagi di Pondok Indah, sekarang juga rutin padel di Senayan. Banyak kenal nasabah prioritas.',
                journal: [{ date: daysAgoText(4), text: 'Makan siang, cerita soal nasabah yang cari apartemen di BSD.' }],
            },
            {
                id: 'k2', name: 'Rina Anggraini', job: 'Dokter gigi', city: 'Jakarta', phone: '0813 2210 4477',
                via: 'k1', closeness: 2, status: 'tertarik', tags: ['tLiburan', 'tKesehatan'],
                notes: 'Suka trip ke Jepang tiap akhir tahun. Sedang cari asuransi perjalanan untuk keluarga.',
                journal: [{ date: daysAgoText(41), text: 'Kenalan di acara ulang tahun Dimas.' }],
            },
            {
                id: 'k3', name: 'Michael Kurniawan', job: 'Pemilik showroom mobil', city: 'Surabaya', phone: '0811 3030 5521',
                via: '', closeness: 2, status: 'prospek', tags: ['tUsaha', 'tGolf'],
                notes: 'Punya tiga showroom. Tertarik buka cabang di Malang.',
                journal: [{ date: daysAgoText(12), text: 'Telepon, minta dikabari kalau ada ruko di Malang.' }],
            },
            {
                id: 'k4', name: 'Yuliana Tan', job: 'Pemilik agen travel', city: 'Bandung', phone: '0822 1100 9087',
                via: 'k2', closeness: 3, status: 'klien', tags: ['tLiburan', 'tUsaha'],
                notes: 'Paket tur Eropa dan Korea. Bisa jadi perantara ke pelanggan yang suka jalan-jalan.',
                journal: [{ date: daysAgoText(2), text: 'Kirim katalog paket tahun baru.' }],
            },
            {
                id: 'k5', name: 'Bagus Wicaksono', job: 'Chef dan pemilik resto', city: 'Yogyakarta', phone: '0857 4412 3001',
                via: '', closeness: 1, status: 'prospek', tags: ['tKuliner', 'tUsaha'],
                notes: 'Resto masakan Jawa modern. Sedang cari pemasok bahan organik.',
                journal: [{ date: daysAgoText(55), text: 'Ketemu di pameran UMKM.' }],
            },
            {
                id: 'k6', name: 'Lestari Hapsari', job: 'Agen properti', city: 'Tangerang', phone: '0878 6650 2234',
                via: 'k1', closeness: 2, status: 'tertarik', tags: ['tProperti', 'tPadel'],
                notes: 'Pegang listing rumah di BSD dan Gading Serpong. Baru ikut komunitas padel di BSD.',
                journal: [{ date: daysAgoText(18), text: 'Tanya soal komisi kalau saya bawa pembeli.' }],
            },
            {
                id: 'k7', name: 'Hendra Gunawan', job: 'Direktur pabrik garmen', city: 'Bandung', phone: '0812 9090 1212',
                via: 'k4', closeness: 1, status: 'prospek', tags: ['tUsaha', 'tLiburan'],
                notes: 'Ajak keluarga liburan dua kali setahun. Lebih suka dihubungi lewat WhatsApp.',
                journal: [{ date: daysAgoText(70), text: 'Dikenalkan Yuliana saat ia pesan tur ke Korea.' }],
            },
            {
                id: 'k8', name: 'Sinta Maharani', job: 'Food blogger', city: 'Jakarta', phone: '0819 4545 7788',
                via: '', closeness: 2, status: 'tertarik', tags: ['tKuliner', 'tLiburan', 'tPadel'],
                notes: 'Pengikut Instagram sekitar 80 ribu. Suka review kafe di Bali. Sering posting main padel bareng temannya.',
                journal: [{ date: daysAgoText(9), text: 'Diskusi kerja sama review produk.' }],
            },
            {
                id: 'k9', name: 'Andreas Wijaya', job: 'Pemilik klinik fisioterapi', city: 'Semarang', phone: '0815 7788 3321',
                via: 'k2', closeness: 1, status: 'prospek', tags: ['tKesehatan', 'tUsaha'],
                notes: 'Mau menambah alat terapi baru tahun depan.',
                journal: [{ date: daysAgoText(36), text: 'Ngobrol singkat di seminar kesehatan.' }],
            },
            {
                id: 'k10', name: 'Fajar Nugroho', job: 'Developer perumahan', city: 'Malang', phone: '0813 1122 6655',
                via: 'k3', closeness: 2, status: 'klien', tags: ['tProperti', 'tGolf'],
                notes: 'Proyek cluster baru di Batu. Hobi golf, kenal baik dengan Michael.',
                journal: [{ date: daysAgoText(22), text: 'Lihat lokasi proyek di Batu.' }],
            },
        ],
    };
}

function startApp() {
    loadData();

    document.querySelector('.searchInput').addEventListener('input', typeSearch);
    document.querySelector('.clearSearchButton').addEventListener('click', clearSearch);
    document.querySelector('.openContactButton').addEventListener('click', openNewContact);
    document.querySelector('.openTagButton').addEventListener('click', openTagModal);
    document.querySelector('.saveContactButton').addEventListener('click', saveContact);
    document.querySelector('.newTagButton').addEventListener('click', addTagFromForm);
    document.querySelector('.saveTagButton').addEventListener('click', addTagFromManager);
    document.querySelector('.exportButton').addEventListener('click', exportData);
    document.querySelector('.importButton').addEventListener('click', chooseImportFile);
    document.querySelector('.importInput').addEventListener('change', importData);
    document.querySelector('.detailBackground').addEventListener('click', closeDetail);
    document.addEventListener('keydown', pressEscape);
    document.addEventListener('keydown', pressArrow);
    document.querySelector('.sparkStat').addEventListener('click', openSapaView);
    document.querySelector('.dialNav').addEventListener('wheel', scrollDial);
    document.querySelector('.dialNav').addEventListener('touchstart', startSwipe);
    document.querySelector('.dialNav').addEventListener('touchend', endSwipe);

    const allStatusTab = document.querySelectorAll('.statusTab');
    for (let index = 0; index < allStatusTab.length; index++) {
        allStatusTab[index].addEventListener('click', chooseStatus);
    }

    const allModal = document.querySelectorAll('.modalBackground');
    for (let index = 0; index < allModal.length; index++) {
        allModal[index].addEventListener('click', closeModal);
    }

    makeColorChoice();
    makeDial();
    showEverything();
}

function loadData() {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData === null) {
        appData = makeSampleData();
    }
    else {
        appData = JSON.parse(savedData);
    }

    fixData();
    saveData();
}

function fixData() {
    for (let index = 0; index < appData.contacts.length; index++) {
        if (STATUS_TEXT[appData.contacts[index].status] === undefined) {
            appData.contacts[index].status = 'prospek';
        }

        if (appData.contacts[index].photo === undefined) {
            const samplePhoto = SAMPLE_PHOTO[appData.contacts[index].id];
            appData.contacts[index].photo = '';

            if (samplePhoto !== undefined) {
                appData.contacts[index].photo = samplePhoto + PHOTO_SIZE;
            }
        }
    }

    for (let index = 0; index < appData.tags.length; index++) {
        const oldColor = OLD_TAG_COLOR.indexOf(appData.tags[index].color);

        if (oldColor !== -1) {
            appData.tags[index].color = TAG_COLOR[oldColor % TAG_COLOR.length];
        }
    }
}

function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
}

function makeId(prefix) {
    return `${prefix}${Date.now()}${Math.floor(Math.random() * 1000)}`;
}

function makeElement(tagName, className, text) {
    const element = document.createElement(tagName);

    if (className !== '') {
        element.className = className;
    }
    if (text !== undefined) {
        element.textContent = text;
    }
    return element;
}

function todayText() {
    return daysAgoText(0);
}

function daysAgoText(totalDays) {
    const date = new Date(Date.now() - totalDays * DAY_MS);
    const month = String(date.getMonth() + 1).padStart(DATE_DIGIT, '0');
    const day = String(date.getDate()).padStart(DATE_DIGIT, '0');
    return `${date.getFullYear()}-${month}-${day}`;
}

function daysSince(dateText) {
    const date = new Date(`${dateText}T00:00:00`);
    const today = new Date(`${todayText()}T00:00:00`);
    return Math.round((today - date) / DAY_MS);
}

function formatDate(dateText) {
    const part = dateText.split('-');
    return `${Number(part[2])} ${MONTH_NAME[Number(part[1]) - 1]} ${part[0]}`;
}

function getInitial(name) {
    const word = name.trim().split(' ');

    if (word.length === 1) {
        return word[0].substring(0, INITIAL_LENGTH).toUpperCase();
    }
    return (word[0][0] + word[word.length - 1][0]).toUpperCase();
}

function makeAvatar(tagName, className, contact) {
    const avatar = makeElement(tagName, className, getInitial(contact.name));

    if (contact.photo !== '') {
        const avatarImage = makeElement('img', 'avatarImage');
        avatarImage.src = contact.photo;
        avatarImage.alt = contact.name;
        avatarImage.addEventListener('error', removePhoto);
        avatar.appendChild(avatarImage);
    }
    return avatar;
}

function removePhoto() {
    event.currentTarget.remove();
}

function findContact(contactId) {
    for (let index = 0; index < appData.contacts.length; index++) {
        if (appData.contacts[index].id === contactId) {
            return appData.contacts[index];
        }
    }
    return null;
}

function findTag(tagId) {
    for (let index = 0; index < appData.tags.length; index++) {
        if (appData.tags[index].id === tagId) {
            return appData.tags[index];
        }
    }
    return null;
}

function countTag(tagId) {
    let total = 0;

    for (let index = 0; index < appData.contacts.length; index++) {
        if (appData.contacts[index].tags.indexOf(tagId) !== -1) {
            total++;
        }
    }
    return total;
}

function lastContactDate(contact) {
    let lastDate = '';

    for (let index = 0; index < contact.journal.length; index++) {
        if (contact.journal[index].date > lastDate) {
            lastDate = contact.journal[index].date;
        }
    }
    return lastDate;
}

function lastContactText(contact) {
    const lastDate = lastContactDate(contact);

    if (lastDate === '') {
        return 'Belum ada jurnal';
    }

    const totalDays = daysSince(lastDate);
    if (totalDays <= 0) {
        return 'Disapa hari ini';
    }
    return `Disapa ${totalDays} hari lalu`;
}

function getScore(contact) {
    if (currentTag !== '' && contact.tags.indexOf(currentTag) === -1) {
        return 0;
    }
    if (currentStatus !== '' && contact.status !== currentStatus) {
        return 0;
    }
    if (searchText === '') {
        return 1;
    }

    const allWord = searchText.toLowerCase().split(' ');
    let score = 0;

    for (let index = 0; index < allWord.length; index++) {
        const word = allWord[index];
        if (word === '') {
            continue;
        }

        let wordScore = 0;
        for (let i = 0; i < contact.tags.length; i++) {
            const tag = findTag(contact.tags[i]);
            if (tag !== null && tag.name.toLowerCase().indexOf(word) !== -1) {
                wordScore += TAG_SCORE;
            }
        }
        if (contact.notes.toLowerCase().indexOf(word) !== -1) {
            wordScore += NOTE_SCORE;
        }
        for (let i = 0; i < contact.journal.length; i++) {
            if (contact.journal[i].text.toLowerCase().indexOf(word) !== -1) {
                wordScore += JOURNAL_SCORE;
            }
        }
        if (contact.name.toLowerCase().indexOf(word) !== -1) {
            wordScore += NAME_SCORE;
        }
        if (`${contact.job} ${contact.city}`.toLowerCase().indexOf(word) !== -1) {
            wordScore += JOB_SCORE;
        }

        if (wordScore === 0) {
            return 0;
        }
        score += wordScore;
    }
    return score;
}

function sortDescending(list, key) {
    for (let index = 0; index < list.length; index++) {
        for (let i = 0; i < list.length - 1 - index; i++) {
            if (list[i][key] < list[i + 1][key]) {
                const tempItem = list[i];
                list[i] = list[i + 1];
                list[i + 1] = tempItem;
            }
        }
    }
}

function getMatchList() {
    const matchList = [];

    for (let index = 0; index < appData.contacts.length; index++) {
        const score = getScore(appData.contacts[index]);
        if (score > 0) {
            matchList.push({ contact: appData.contacts[index], score: score });
        }
    }

    sortDescending(matchList, 'score');
    return matchList;
}

function showEverything() {
    showTagFilter();
    showReminder();
    showStats();
    showDate();
    showSuggest();
    showResultInfo();
    showList();
    showChain();
}

function showStats() {
    let totalProspek = 0;
    let totalKlien = 0;
    let totalSapa = 0;

    for (let index = 0; index < appData.contacts.length; index++) {
        const contact = appData.contacts[index];
        const lastDate = lastContactDate(contact);

        if (contact.status === 'klien') {
            totalKlien++;
        }
        else {
            totalProspek++;
        }
        if (lastDate === '' || daysSince(lastDate) > REMIND_DAYS) {
            totalSapa++;
        }
    }

    document.querySelector('.totalStat').textContent = appData.contacts.length;
    document.querySelector('.prospekStat').textContent = totalProspek;
    document.querySelector('.klienStat').textContent = totalKlien;
    document.querySelector('.sapaStat').textContent = totalSapa;
}

function showDate() {
    const today = new Date();
    document.querySelector('.dateText').textContent = `${DAY_NAME[today.getDay()]}, ${today.getDate()} ${FULL_MONTH[today.getMonth()]} ${today.getFullYear()}`;
}

function makeWeekText() {
    let totalWeek = 0;

    for (let index = 0; index < appData.contacts.length; index++) {
        const lastDate = lastContactDate(appData.contacts[index]);
        if (lastDate !== '' && daysSince(lastDate) < WEEK_DAYS) {
            totalWeek++;
        }
    }

    if (totalWeek === 0) {
        return 'Minggu ini belum ada yang disapa. Mulai dari satu orang saja.';
    }
    return `Minggu ini kamu sudah menyapa ${totalWeek} orang. Klik nama untuk lihat catatannya.`;
}

function getSuggestList() {
    const suggestList = [];

    for (let index = 0; index < appData.contacts.length; index++) {
        const contact = appData.contacts[index];
        const lastDate = lastContactDate(contact);
        let totalDays = NEVER_DAYS;

        if (lastDate !== '') {
            totalDays = daysSince(lastDate);
        }
        suggestList.push({ contact: contact, totalDays: totalDays });
    }

    sortDescending(suggestList, 'totalDays');
    return suggestList;
}

function showSuggest() {
    const suggestCard = document.querySelector('.suggestCard');
    const suggestList = getSuggestList();
    suggestCard.innerHTML = '';

    if (suggestList.length === 0) {
        suggestCard.style.display = 'none';
        return;
    }
    suggestCard.style.display = '';

    if (suggestIndex >= suggestList.length) {
        suggestIndex = 0;
    }

    const contact = suggestList[suggestIndex].contact;
    const totalDays = suggestList[suggestIndex].totalDays;
    const suggestPerson = makeElement('div', 'suggestPerson', '');
    const suggestNameDiv = makeElement('div', '', '');
    const suggestAction = makeElement('div', 'suggestAction', '');
    const openButton = makeElement('button', 'textLink', 'Lihat catatan');
    const nextButton = makeElement('button', 'textLink', 'Orang lain ↻');
    let dayText = `${totalDays} hari belum ada kabar.`;

    if (totalDays === NEVER_DAYS) {
        dayText = 'Belum pernah ada jurnal.';
    }
    else if (totalDays === 0) {
        dayText = 'Sudah disapa hari ini.';
    }
    else if (totalDays <= REMIND_DAYS) {
        dayText = `Terakhir disapa ${totalDays} hari lalu.`;
    }

    suggestNameDiv.appendChild(makeElement('div', 'suggestName', contact.name));
    suggestNameDiv.appendChild(makeElement('div', 'suggestJob', contact.job));
    suggestPerson.appendChild(makeAvatar('span', 'suggestInitial', contact));
    suggestPerson.appendChild(suggestNameDiv);

    if (contact.phone !== '') {
        const whatsappLink = makeContactLink(contact.phone).querySelector('.whatsappLink');
        whatsappLink.textContent = 'WhatsApp';
        suggestAction.appendChild(whatsappLink);
    }
    openButton.setAttribute('data-contact', contact.id);
    openButton.addEventListener('click', clickContact);
    nextButton.addEventListener('click', showNextSuggest);
    suggestAction.appendChild(openButton);
    suggestAction.appendChild(nextButton);

    suggestCard.appendChild(makeElement('div', 'suggestLabel', 'Coba sapa hari ini'));
    suggestCard.appendChild(suggestPerson);
    suggestCard.appendChild(makeElement('p', 'suggestDays', dayText));
    suggestCard.appendChild(suggestAction);
}

function showNextSuggest() {
    suggestIndex++;
    showSuggest();
    document.querySelector('.suggestCard').classList.remove('flipCard');
    setTimeout(() => {
        document.querySelector('.suggestCard').classList.add('flipCard');
    }, RESTART_DELAY);
}

function showTagFilter() {
    const tagFilterDiv = document.querySelector('.tagFilterDiv');
    tagFilterDiv.innerHTML = '';

    const allButton = makeElement('button', 'tagFilter', '');
    allButton.setAttribute('data-tag', '');
    allButton.appendChild(makeElement('span', 'tagFilterName', 'Semua orang'));
    allButton.appendChild(makeElement('span', 'tagFilterCount', appData.contacts.length));
    allButton.addEventListener('click', chooseTag);
    if (currentTag === '') {
        allButton.classList.add('activeTag');
    }
    tagFilterDiv.appendChild(allButton);

    for (let index = 0; index < appData.tags.length; index++) {
        const tag = appData.tags[index];
        const tagButton = makeElement('button', 'tagFilter', '');
        const tagDot = makeElement('span', 'tagDot', '');

        tagDot.style.backgroundColor = tag.color;
        tagButton.setAttribute('data-tag', tag.id);
        tagButton.appendChild(tagDot);
        tagButton.appendChild(makeElement('span', 'tagFilterName', tag.name));
        tagButton.appendChild(makeElement('span', 'tagFilterCount', countTag(tag.id)));
        tagButton.addEventListener('click', chooseTag);

        if (currentTag === tag.id) {
            tagButton.classList.add('activeTag');
        }
        tagFilterDiv.appendChild(tagButton);
    }
}

function showReminder() {
    const reminderDiv = document.querySelector('.reminderDiv');
    const reminderList = [];
    reminderDiv.innerHTML = '';

    for (let index = 0; index < appData.contacts.length; index++) {
        const contact = appData.contacts[index];
        const lastDate = lastContactDate(contact);
        let totalDays = NEVER_DAYS;

        if (lastDate !== '') {
            totalDays = daysSince(lastDate);
        }

        if (totalDays > REMIND_DAYS) {
            reminderList.push({ contact: contact, totalDays: totalDays });
        }
    }

    if (reminderList.length === 0) {
        reminderDiv.appendChild(makeElement('p', 'emptyText', 'Semua kenalan sudah disapa bulan ini.'));
        return;
    }

    sortDescending(reminderList, 'totalDays');

    for (let index = 0; index < reminderList.length && index < MAX_REMINDER; index++) {
        const contact = reminderList[index].contact;
        const reminderItem = makeElement('button', 'reminderItem', '');
        let dayText = `${reminderList[index].totalDays} hari`;

        if (reminderList[index].totalDays === NEVER_DAYS) {
            dayText = 'belum pernah';
        }

        reminderItem.setAttribute('data-contact', contact.id);
        reminderItem.appendChild(makeAvatar('span', 'miniInitial', contact));
        reminderItem.appendChild(makeElement('span', 'reminderName', contact.name));
        reminderItem.appendChild(makeElement('span', 'reminderDays', dayText));
        reminderItem.addEventListener('click', clickContact);
        reminderDiv.appendChild(reminderItem);
    }
}

function showResultInfo() {
    const resultInfo = document.querySelector('.resultInfo');
    const totalMatch = getMatchList().length;
    const tag = findTag(currentTag);
    let filterText = '';

    if (currentStatus !== '') {
        filterText += ` berstatus ${STATUS_TEXT[currentStatus].toLowerCase()}`;
    }

    if (searchText !== '' && tag !== null) {
        filterText += ` cocok dengan "${searchText}" di tag ${tag.name}`;
    }
    else if (searchText !== '') {
        filterText += ` cocok dengan "${searchText}"`;
    }
    else if (tag !== null) {
        filterText += ` dengan tag ${tag.name}`;
    }

    if (filterText === '') {
        resultInfo.textContent = makeWeekText();
    }
    else {
        resultInfo.textContent = `${totalMatch} orang${filterText}.`;
    }
}

function showList() {
    const listDiv = document.querySelector('.listDiv');
    const matchList = getMatchList();
    listDiv.innerHTML = '';
    showDialCenter();

    if (matchList.length === 0) {
        listDiv.appendChild(makeElement('p', 'emptyText bigEmpty', 'Belum ada orang yang cocok. Coba kata lain, atau tambahkan tag ke kenalanmu.'));
        return;
    }

    for (let index = 0; index < matchList.length; index++) {
        const contact = matchList[index].contact;
        const viaContact = findContact(contact.via);
        const contactRow = makeElement('button', 'contactRow', '');
        const rowPerson = makeElement('div', 'rowPerson', '');
        const rowNameDiv = makeElement('div', '', '');
        const rowLast = makeElement('div', 'rowLast', '');

        rowNameDiv.appendChild(makeElement('div', 'rowName', contact.name));
        rowNameDiv.appendChild(makeElement('div', 'rowJob', `${contact.job} · ${contact.city}`));
        rowPerson.appendChild(makeAvatar('span', 'rowInitial', contact));
        rowPerson.appendChild(rowNameDiv);

        rowLast.appendChild(makeElement('div', '', lastContactText(contact)));
        if (viaContact !== null) {
            rowLast.appendChild(makeElement('div', 'viaText', `Lewat ${viaContact.name}`));
        }

        contactRow.appendChild(rowPerson);
        contactRow.appendChild(makeTagChipDiv(contact.tags));
        contactRow.appendChild(makeStatusBadge(contact.status));
        contactRow.appendChild(rowLast);
        contactRow.appendChild(makeElement('span', 'rowArrow', '→'));

        contactRow.setAttribute('data-contact', contact.id);
        contactRow.addEventListener('click', clickContact);
        listDiv.appendChild(contactRow);
    }
}

function makeStatusBadge(status) {
    return makeElement('span', `statusBadge ${status}Badge`, STATUS_TEXT[status]);
}

function makeTagChipDiv(tagIdList) {
    const tagChipDiv = makeElement('div', 'tagChipDiv', '');

    for (let index = 0; index < tagIdList.length; index++) {
        const tag = findTag(tagIdList[index]);
        if (tag === null) {
            continue;
        }

        const tagChip = makeElement('span', 'tagChip', tag.name);
        tagChip.style.borderColor = tag.color;
        tagChip.style.color = tag.color;
        tagChipDiv.appendChild(tagChip);
    }
    return tagChipDiv;
}

function typeSearch() {
    searchText = event.currentTarget.value.trim();
    showView('kenalan');
    document.querySelector('.searchDiv').classList.toggle('filledSearch', searchText !== '');
    showResultInfo();
    showList();
}

function clearSearch() {
    document.querySelector('.searchInput').value = '';
    document.querySelector('.searchDiv').classList.remove('filledSearch');
    searchText = '';
    showResultInfo();
    showList();
}

function chooseTag() {
    const tagId = event.currentTarget.getAttribute('data-tag');

    if (currentTag === tagId) {
        currentTag = '';
    }
    else {
        currentTag = tagId;
    }
    showEverything();
    showView('kenalan');
}

function chooseStatus() {
    const allStatusTab = document.querySelectorAll('.statusTab');
    currentStatus = event.currentTarget.getAttribute('data-status');

    for (let index = 0; index < allStatusTab.length; index++) {
        allStatusTab[index].classList.remove('activeStatus');
    }
    event.currentTarget.classList.add('activeStatus');

    showResultInfo();
    showList();
}

function clickContact() {
    openDetail(event.currentTarget.getAttribute('data-contact'));
}

function openDetail(contactId) {
    const contact = findContact(contactId);
    const detailContent = document.querySelector('.detailContent');
    const viaContact = findContact(contact.via);

    openedContact = contactId;
    detailContent.innerHTML = '';

    const detailTop = makeElement('div', 'detailTop', '');
    detailTop.appendChild(makeAvatar('div', 'detailInitial', contact));
    detailTop.appendChild(makeStatusBadge(contact.status));
    detailTop.appendChild(makeElement('div', 'closeLabel', CLOSE_TEXT[contact.closeness]));
    detailContent.appendChild(detailTop);

    detailContent.appendChild(makeElement('h2', 'detailName', contact.name));
    detailContent.appendChild(makeElement('p', 'detailJob', `${contact.job} · ${contact.city}`));
    if (contact.phone !== '') {
        detailContent.appendChild(makeElement('p', 'detailPhone', contact.phone));
        detailContent.appendChild(makeContactLink(contact.phone));
    }
    detailContent.appendChild(makeTagChipDiv(contact.tags));

    const viaBox = makeElement('div', 'detailBox', '');
    viaBox.appendChild(makeElement('div', 'detailLabel', 'Siapa yang mengenalkan'));
    if (viaContact !== null) {
        viaBox.appendChild(makeElement('p', 'detailSmall', 'Dikenalkan oleh'));
        viaBox.appendChild(makePersonLink(viaContact));
    }
    else {
        viaBox.appendChild(makeElement('p', 'detailSmall', 'Kenal langsung, tanpa perantara.'));
    }

    const introducedList = [];
    for (let index = 0; index < appData.contacts.length; index++) {
        if (appData.contacts[index].via === contactId) {
            introducedList.push(appData.contacts[index]);
        }
    }
    if (introducedList.length > 0) {
        viaBox.appendChild(makeElement('p', 'detailSmall', 'Pernah mengenalkanmu ke'));
        for (let index = 0; index < introducedList.length; index++) {
            viaBox.appendChild(makePersonLink(introducedList[index]));
        }
    }
    detailContent.appendChild(viaBox);

    const noteBox = makeElement('div', 'detailBox', '');
    let noteText = contact.notes;

    if (noteText === '') {
        noteText = 'Belum ada catatan.';
    }
    noteBox.appendChild(makeElement('div', 'detailLabel', 'Catatan'));
    noteBox.appendChild(makeElement('p', 'detailNote', noteText));
    detailContent.appendChild(noteBox);

    const journalBox = makeElement('div', 'detailBox', '');
    journalBox.appendChild(makeElement('div', 'detailLabel', 'Jurnal obrolan'));

    const journalForm = makeElement('div', 'journalForm', '');
    const dateInput = makeElement('input', 'formInput journalDate', undefined);
    const textInput = makeElement('textarea', 'formInput journalText', undefined);
    const journalButton = makeElement('button', 'mainButton smallButton', 'Simpan jurnal');
    const quickButton = makeElement('button', 'lineButton smallButton', 'Sudah disapa hari ini');
    const journalButtonDiv = makeElement('div', 'journalButtonDiv', '');

    dateInput.type = 'date';
    dateInput.value = todayText();
    textInput.rows = JOURNAL_ROWS;
    textInput.placeholder = 'Apa yang kalian bicarakan hari ini?';
    journalButton.addEventListener('click', addJournal);
    quickButton.addEventListener('click', addQuickJournal);
    journalButtonDiv.appendChild(journalButton);
    journalButtonDiv.appendChild(quickButton);

    journalForm.appendChild(dateInput);
    journalForm.appendChild(textInput);
    journalForm.appendChild(journalButtonDiv);
    journalBox.appendChild(journalForm);
    journalBox.appendChild(makeJournalList(contact));
    detailContent.appendChild(journalBox);

    const actionDiv = makeElement('div', 'detailAction', '');
    const editButton = makeElement('button', 'lineButton smallButton', 'Ubah data');
    const deleteButton = makeElement('button', 'textButton', 'Hapus kontak');
    editButton.addEventListener('click', openEditContact);
    deleteButton.addEventListener('click', deleteContact);
    actionDiv.appendChild(editButton);
    actionDiv.appendChild(deleteButton);
    detailContent.appendChild(actionDiv);

    document.querySelector('.detailBackground').classList.add('showDetail');
    document.querySelector('.detailPanel').scrollTop = 0;
}

function makeContactLink(phone) {
    const contactLinkDiv = makeElement('div', 'contactLinkDiv', '');
    const whatsappLink = makeElement('a', 'contactLink whatsappLink', 'Chat WhatsApp');
    const callLink = makeElement('a', 'contactLink', 'Telepon');
    let phoneNumber = phone.replace(/[^0-9]/g, '');

    if (phoneNumber.startsWith('0')) {
        phoneNumber = COUNTRY_CODE + phoneNumber.slice(1);
    }

    whatsappLink.href = `https://wa.me/${phoneNumber}`;
    whatsappLink.target = '_blank';
    whatsappLink.rel = 'noopener';
    callLink.href = `tel:+${phoneNumber}`;

    contactLinkDiv.appendChild(whatsappLink);
    contactLinkDiv.appendChild(callLink);
    return contactLinkDiv;
}

function makePersonLink(contact) {
    const personLink = makeElement('button', 'personLink', '');

    personLink.setAttribute('data-contact', contact.id);
    personLink.appendChild(makeAvatar('span', 'miniInitial', contact));
    personLink.appendChild(makeElement('span', '', contact.name));
    personLink.addEventListener('click', clickContact);
    return personLink;
}

function makeJournalList(contact) {
    const journalList = makeElement('div', 'journalList', '');
    const sortedJournal = contact.journal.slice();

    sortDescending(sortedJournal, 'date');

    if (sortedJournal.length === 0) {
        journalList.appendChild(makeElement('p', 'emptyText', 'Belum ada jurnal. Tulis obrolan terakhir kalian.'));
    }

    for (let index = 0; index < sortedJournal.length; index++) {
        const journalItem = makeElement('div', 'journalItem', '');
        const journalTop = makeElement('div', 'journalTop', '');
        const removeButton = makeElement('button', 'textButton', 'hapus');

        removeButton.setAttribute('data-index', contact.journal.indexOf(sortedJournal[index]));
        removeButton.addEventListener('click', deleteJournal);

        journalTop.appendChild(makeElement('span', 'journalDateText', formatDate(sortedJournal[index].date)));
        journalTop.appendChild(removeButton);
        journalItem.appendChild(journalTop);
        journalItem.appendChild(makeElement('p', 'journalItemText', sortedJournal[index].text));
        journalList.appendChild(journalItem);
    }
    return journalList;
}

function addJournal() {
    const contact = findContact(openedContact);
    const dateValue = document.querySelector('.journalDate').value;
    const textValue = document.querySelector('.journalText').value.trim();

    if (textValue === '' || dateValue === '') {
        document.querySelector('.journalText').focus();
        return;
    }

    contact.journal.push({ date: dateValue, text: textValue });
    saveData();
    showEverything();
    openDetail(openedContact);
}

function addQuickJournal() {
    const contact = findContact(openedContact);

    contact.journal.push({ date: todayText(), text: QUICK_JOURNAL });
    saveData();
    showEverything();
    openDetail(openedContact);
}

function deleteJournal() {
    const contact = findContact(openedContact);
    const journalIndex = Number(event.currentTarget.getAttribute('data-index'));

    if (confirm('Hapus catatan jurnal ini?')) {
        contact.journal.splice(journalIndex, 1);
        saveData();
        showEverything();
        openDetail(openedContact);
    }
}

function closeDetail() {
    const detailBackground = document.querySelector('.detailBackground');

    if (event.target === detailBackground || event.target.classList.contains('closeDetailButton') || event.type === 'keydown') {
        detailBackground.classList.remove('showDetail');
        openedContact = '';
    }
}

function deleteContact() {
    const contact = findContact(openedContact);

    if (!confirm(`Hapus ${contact.name} beserta semua jurnalnya?`)) {
        return;
    }

    for (let index = 0; index < appData.contacts.length; index++) {
        if (appData.contacts[index].via === contact.id) {
            appData.contacts[index].via = '';
        }
    }
    appData.contacts.splice(appData.contacts.indexOf(contact), 1);
    saveData();

    document.querySelector('.detailBackground').classList.remove('showDetail');
    openedContact = '';
    showEverything();
}

function openNewContact() {
    editingContact = '';
    document.querySelector('.contactModal .modalTitle').textContent = 'Tambah kontak';
    document.querySelector('.nameInput').value = '';
    document.querySelector('.jobInput').value = '';
    document.querySelector('.cityInput').value = '';
    document.querySelector('.phoneInput').value = '';
    document.querySelector('.photoInput').value = '';
    document.querySelector('.closeInput').value = '1';
    document.querySelector('.statusInput').value = 'prospek';
    document.querySelector('.noteInput').value = '';

    makeViaOption('');
    makeTagChoice([]);
    openModal('.contactModal');
}

function openEditContact() {
    const contact = findContact(openedContact);

    editingContact = contact.id;
    document.querySelector('.contactModal .modalTitle').textContent = 'Ubah data kontak';
    document.querySelector('.nameInput').value = contact.name;
    document.querySelector('.jobInput').value = contact.job;
    document.querySelector('.cityInput').value = contact.city;
    document.querySelector('.phoneInput').value = contact.phone;
    document.querySelector('.photoInput').value = contact.photo;
    document.querySelector('.closeInput').value = String(contact.closeness);
    document.querySelector('.statusInput').value = contact.status;
    document.querySelector('.noteInput').value = contact.notes;

    makeViaOption(contact.via);
    makeTagChoice(contact.tags);
    document.querySelector('.detailBackground').classList.remove('showDetail');
    openModal('.contactModal');
}

function makeViaOption(selectedId) {
    const viaInput = document.querySelector('.viaInput');
    viaInput.innerHTML = '';

    const emptyOption = makeElement('option', '', 'Kenal langsung');
    emptyOption.value = '';
    viaInput.appendChild(emptyOption);

    for (let index = 0; index < appData.contacts.length; index++) {
        const contact = appData.contacts[index];
        if (contact.id === editingContact) {
            continue;
        }

        const option = makeElement('option', '', contact.name);
        option.value = contact.id;
        viaInput.appendChild(option);
    }
    viaInput.value = selectedId;
}

function makeTagChoice(checkedList) {
    const tagChoiceDiv = document.querySelector('.tagChoiceDiv');
    tagChoiceDiv.innerHTML = '';

    for (let index = 0; index < appData.tags.length; index++) {
        const tag = appData.tags[index];
        const tagChoice = makeElement('label', 'tagChoice', '');
        const checkBox = makeElement('input', '', undefined);

        checkBox.type = 'checkbox';
        checkBox.value = tag.id;
        checkBox.checked = checkedList.indexOf(tag.id) !== -1;
        checkBox.addEventListener('change', changeTagChoice);
        tagChoice.style.borderColor = tag.color;
        tagChoice.setAttribute('data-color', tag.color);
        tagChoice.appendChild(checkBox);
        tagChoice.appendChild(makeElement('span', '', tag.name));
        tagChoiceDiv.appendChild(tagChoice);
        paintTagChoice(tagChoice);
    }
}

function changeTagChoice() {
    paintTagChoice(event.currentTarget.parentElement);
}

function paintTagChoice(tagChoice) {
    const tagColor = tagChoice.getAttribute('data-color');

    if (tagChoice.querySelector('input').checked) {
        tagChoice.style.backgroundColor = tagColor;
        tagChoice.style.color = '#ffffff';
    }
    else {
        tagChoice.style.backgroundColor = 'transparent';
        tagChoice.style.color = tagColor;
    }
}

function getCheckedTag() {
    const allCheckBox = document.querySelectorAll('.tagChoiceDiv input');
    const checkedList = [];

    for (let index = 0; index < allCheckBox.length; index++) {
        if (allCheckBox[index].checked) {
            checkedList.push(allCheckBox[index].value);
        }
    }
    return checkedList;
}

function createTag(tagName, tagColor) {
    const cleanName = tagName.trim().toLowerCase();

    if (cleanName === '') {
        return 'Nama tag masih kosong.';
    }
    for (let index = 0; index < appData.tags.length; index++) {
        if (appData.tags[index].name === cleanName) {
            return `Tag "${cleanName}" sudah ada.`;
        }
    }

    appData.tags.push({ id: makeId('t'), name: cleanName, color: tagColor });
    saveData();
    return '';
}

function addTagFromForm() {
    const newTagInput = document.querySelector('.newTagInput');
    const checkedList = getCheckedTag();
    const tagColor = TAG_COLOR[appData.tags.length % TAG_COLOR.length];
    const warning = createTag(newTagInput.value, tagColor);

    document.querySelector('.formWarning').textContent = warning;
    if (warning !== '') {
        return;
    }

    checkedList.push(appData.tags[appData.tags.length - 1].id);
    newTagInput.value = '';
    makeTagChoice(checkedList);
    showTagFilter();
}

function saveContact() {
    const nameValue = document.querySelector('.nameInput').value.trim();

    if (nameValue === '') {
        document.querySelector('.formWarning').textContent = 'Namanya belum diisi.';
        document.querySelector('.nameInput').focus();
        return;
    }

    let contact = findContact(editingContact);
    if (contact === null) {
        contact = { id: makeId('k'), journal: [] };
        appData.contacts.push(contact);
    }

    contact.name = nameValue;
    contact.job = document.querySelector('.jobInput').value.trim();
    contact.city = document.querySelector('.cityInput').value.trim();
    contact.phone = document.querySelector('.phoneInput').value.trim();
    contact.photo = document.querySelector('.photoInput').value.trim();
    contact.via = document.querySelector('.viaInput').value;
    contact.closeness = Number(document.querySelector('.closeInput').value);
    contact.status = document.querySelector('.statusInput').value;
    contact.tags = getCheckedTag();
    contact.notes = document.querySelector('.noteInput').value.trim();

    saveData();
    closeAllModal();
    showEverything();
    openDetail(contact.id);
}

function openTagModal() {
    document.querySelector('.tagNameInput').value = '';
    document.querySelector('.tagWarning').textContent = '';
    showTagManager();
    openModal('.tagModal');
}

function makeColorChoice() {
    const colorChoiceDiv = document.querySelector('.colorChoiceDiv');

    for (let index = 0; index < TAG_COLOR.length; index++) {
        const colorButton = makeElement('button', 'colorButton', '');
        colorButton.style.backgroundColor = TAG_COLOR[index];
        colorButton.setAttribute('data-color', TAG_COLOR[index]);
        colorButton.addEventListener('click', chooseColor);

        if (index === 0) {
            colorButton.classList.add('activeColor');
        }
        colorChoiceDiv.appendChild(colorButton);
    }
}

function chooseColor() {
    const allColorButton = document.querySelectorAll('.colorButton');

    for (let index = 0; index < allColorButton.length; index++) {
        allColorButton[index].classList.remove('activeColor');
    }
    event.currentTarget.classList.add('activeColor');
    chosenColor = event.currentTarget.getAttribute('data-color');
}

function showTagManager() {
    const tagManageDiv = document.querySelector('.tagManageDiv');
    tagManageDiv.innerHTML = '';

    for (let index = 0; index < appData.tags.length; index++) {
        const tag = appData.tags[index];
        const tagRow = makeElement('div', 'tagRow', '');
        const tagDot = makeElement('span', 'tagDot', '');
        const removeButton = makeElement('button', 'textButton', 'hapus');

        tagDot.style.backgroundColor = tag.color;
        removeButton.setAttribute('data-tag', tag.id);
        removeButton.addEventListener('click', deleteTag);

        tagRow.appendChild(tagDot);
        tagRow.appendChild(makeElement('span', 'tagRowName', tag.name));
        tagRow.appendChild(makeElement('span', 'tagRowCount', `${countTag(tag.id)} orang`));
        tagRow.appendChild(removeButton);
        tagManageDiv.appendChild(tagRow);
    }
}

function addTagFromManager() {
    const tagNameInput = document.querySelector('.tagNameInput');
    const warning = createTag(tagNameInput.value, chosenColor);

    document.querySelector('.tagWarning').textContent = warning;
    if (warning === '') {
        tagNameInput.value = '';
        showTagManager();
        showTagFilter();
    }
}

function deleteTag() {
    const tagId = event.currentTarget.getAttribute('data-tag');
    const tag = findTag(tagId);

    if (!confirm(`Hapus tag "${tag.name}"? Tag ini akan dilepas dari ${countTag(tagId)} orang.`)) {
        return;
    }

    for (let index = 0; index < appData.contacts.length; index++) {
        const tagIndex = appData.contacts[index].tags.indexOf(tagId);
        if (tagIndex !== -1) {
            appData.contacts[index].tags.splice(tagIndex, 1);
        }
    }
    appData.tags.splice(appData.tags.indexOf(tag), 1);

    if (currentTag === tagId) {
        currentTag = '';
    }
    saveData();
    showTagManager();
    showEverything();
}

function openModal(modalName) {
    document.querySelector('.formWarning').textContent = '';
    document.querySelector(modalName).classList.add('showModal');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    if (event.target === event.currentTarget || event.target.classList.contains('closeModalButton')) {
        closeAllModal();
    }
}

function closeAllModal() {
    const allModal = document.querySelectorAll('.modalBackground');

    for (let index = 0; index < allModal.length; index++) {
        allModal[index].classList.remove('showModal');
    }
    document.body.style.overflow = '';
}

function getChildList(contactId) {
    const childList = [];

    for (let index = 0; index < appData.contacts.length; index++) {
        if (appData.contacts[index].via === contactId) {
            childList.push(appData.contacts[index]);
        }
    }
    return childList;
}

function countDescendant(contactId, seenList) {
    const childList = getChildList(contactId);
    let total = 0;

    for (let index = 0; index < childList.length; index++) {
        if (seenList.indexOf(childList[index].id) === -1) {
            seenList.push(childList[index].id);
            total += 1 + countDescendant(childList[index].id, seenList);
        }
    }
    return total;
}

function countIntroduction() {
    let total = 0;

    for (let index = 0; index < appData.contacts.length; index++) {
        if (findContact(appData.contacts[index].via) !== null) {
            total += 1;
        }
    }
    return total;
}

function makeChainPerson(contact) {
    const chainPerson = makeElement('button', 'chainPerson');
    const chainTextDiv = makeElement('span', 'chainTextDiv');

    chainPerson.setAttribute('data-contact', contact.id);
    chainPerson.appendChild(makeAvatar('span', 'chainInitial', contact));
    chainTextDiv.appendChild(makeElement('span', 'chainName', contact.name));
    chainTextDiv.appendChild(makeElement('span', 'chainJob', contact.job));
    chainPerson.appendChild(chainTextDiv);
    chainPerson.addEventListener('click', clickContact);
    chainPerson.addEventListener('mouseenter', showChainPath);
    chainPerson.addEventListener('mouseleave', hideChainPath);
    return chainPerson;
}

function makeChainBranch(contact, placedList) {
    const chainBranch = makeElement('div', 'chainBranch');
    const chainChildDiv = makeElement('div', 'chainChildDiv');
    const childList = getChildList(contact.id);

    placedList.push(contact.id);
    chainBranch.appendChild(makeChainPerson(contact));

    for (let index = 0; index < childList.length; index++) {
        if (placedList.indexOf(childList[index].id) === -1) {
            chainChildDiv.appendChild(makeChainBranch(childList[index], placedList));
        }
    }
    if (chainChildDiv.children.length > 0) {
        chainBranch.appendChild(chainChildDiv);
    }
    return chainBranch;
}

function makeChainTree(contact, placedList) {
    const chainTree = makeElement('div', 'chainTree');
    chainTree.appendChild(makeChainBranch(contact, placedList));
    return chainTree;
}

function showChain() {
    const chainDiv = document.querySelector('.chainDiv');
    const chainLoneDiv = document.querySelector('.chainLoneDiv');
    const chainInfo = document.querySelector('.chainInfo');
    const rootList = [];
    const placedList = [];

    chainDiv.innerHTML = '';
    chainLoneDiv.innerHTML = '';
    document.querySelector('.chainPathText').textContent = CHAIN_HINT;

    for (let index = 0; index < appData.contacts.length; index++) {
        const contact = appData.contacts[index];
        if (findContact(contact.via) === null) {
            rootList.push({ contact: contact, total: countDescendant(contact.id, [contact.id]) });
        }
    }
    sortDescending(rootList, 'total');

    for (let index = 0; index < rootList.length; index++) {
        if (rootList[index].total > 0) {
            chainDiv.appendChild(makeChainTree(rootList[index].contact, placedList));
        }
        else {
            placedList.push(rootList[index].contact.id);
            chainLoneDiv.appendChild(makeChainPerson(rootList[index].contact));
        }
    }

    for (let index = 0; index < appData.contacts.length; index++) {
        if (placedList.indexOf(appData.contacts[index].id) === -1) {
            chainDiv.appendChild(makeChainTree(appData.contacts[index], placedList));
        }
    }

    if (rootList.length > 0 && rootList[0].total > 0) {
        chainInfo.textContent = `${rootList[0].contact.name} membuka jalan ke ${rootList[0].total} orang. Jaga hubungan baik dengannya.`;
    }
    else {
        chainInfo.textContent = 'Belum ada yang saling mengenalkan. Isi kolom "Dikenalkan oleh" waktu menambah kontak.';
    }

    if (chainLoneDiv.children.length === 0) {
        document.querySelector('.chainSubTitle').classList.add('hiddenChain');
        document.querySelector('.chainLoneText').classList.add('hiddenChain');
    }
    else {
        document.querySelector('.chainSubTitle').classList.remove('hiddenChain');
        document.querySelector('.chainLoneText').classList.remove('hiddenChain');
    }
}

function showChainPath() {
    const pathList = [];
    let contact = findContact(event.currentTarget.getAttribute('data-contact'));

    while (contact !== null && pathList.indexOf(contact) === -1) {
        pathList.unshift(contact);
        contact = findContact(contact.via);
    }

    const allChainPerson = document.querySelectorAll('.chainPerson');
    for (let index = 0; index < allChainPerson.length; index++) {
        for (let i = 0; i < pathList.length; i++) {
            if (allChainPerson[index].getAttribute('data-contact') === pathList[i].id) {
                allChainPerson[index].classList.add('pathPerson');
            }
        }
    }

    const pathText = document.querySelector('.chainPathText');
    if (pathList.length === 1) {
        pathText.textContent = `${pathList[0].name} kamu kenal langsung.`;
        return;
    }

    let nameText = pathList[0].name;
    for (let index = 1; index < pathList.length; index++) {
        nameText += ` → ${pathList[index].name}`;
    }
    pathText.textContent = `Jalurnya: ${nameText}`;
}

function hideChainPath() {
    const allPathPerson = document.querySelectorAll('.pathPerson');

    for (let index = 0; index < allPathPerson.length; index++) {
        allPathPerson[index].classList.remove('pathPerson');
    }
    document.querySelector('.chainPathText').textContent = CHAIN_HINT;
}

function makeDial() {
    const allDialItem = document.querySelectorAll('.dialItem');

    for (let index = 0; index < allDialItem.length; index++) {
        const angle = index * DIAL_STEP;
        allDialItem[index].setAttribute('data-angle', angle);
        allDialItem[index].style.transform = `translate(-50%, -50%) rotate(${angle}deg) translateY(-${DIAL_RADIUS}px)`;
        allDialItem[index].addEventListener('click', chooseView);
    }
    showView(currentView);
}

function chooseView() {
    showView(event.currentTarget.getAttribute('data-view'));
}

function openSapaView() {
    showView('sapa');
}

function showView(viewName) {
    const allViewPanel = document.querySelectorAll('.viewPanel');
    const allDialItem = document.querySelectorAll('.dialItem');
    let angle = 0;

    for (let index = 0; index < allViewPanel.length; index++) {
        if (allViewPanel[index].getAttribute('data-view') === viewName) {
            allViewPanel[index].classList.add('activeView');
        }
        else {
            allViewPanel[index].classList.remove('activeView');
        }
    }

    for (let index = 0; index < allDialItem.length; index++) {
        if (allDialItem[index].getAttribute('data-view') === viewName) {
            allDialItem[index].classList.add('activeDial');
            angle = allDialItem[index].getAttribute('data-angle');
        }
        else {
            allDialItem[index].classList.remove('activeDial');
        }
    }

    if (currentView !== viewName) {
        window.scrollTo(0, 0);
    }
    currentView = viewName;
    document.querySelector('.dialWheel').style.transform = `rotate(${-angle}deg)`;
    showDialCenter();
    centerChain();
}

function centerChain() {
    const allChainTree = document.querySelectorAll('.chainTree');

    for (let index = 0; index < allChainTree.length; index++) {
        allChainTree[index].scrollLeft = (allChainTree[index].scrollWidth - allChainTree[index].clientWidth) / 2;
    }
}

function showDialCenter() {
    const dialCenter = document.querySelector('.dialCenter');

    if (currentView === 'kenalan') {
        dialCenter.textContent = `${getMatchList().length} orang di daftar`;
    }
    else if (currentView === 'tag') {
        dialCenter.textContent = `${appData.tags.length} tag`;
    }
    else if (currentView === 'sapa') {
        dialCenter.textContent = `${document.querySelectorAll('.reminderItem').length} orang menunggu kabar`;
    }
    else if (currentView === 'rantai') {
        dialCenter.textContent = `${countIntroduction()} perkenalan tercatat`;
    }
    else {
        dialCenter.textContent = 'tersimpan di browser ini';
    }
}

function moveDial(step) {
    const allDialItem = document.querySelectorAll('.dialItem');
    let activeIndex = 0;

    for (let index = 0; index < allDialItem.length; index++) {
        if (allDialItem[index].getAttribute('data-view') === currentView) {
            activeIndex = index;
        }
    }

    const nextIndex = activeIndex + step;
    if (nextIndex < 0 || nextIndex >= allDialItem.length) {
        return;
    }
    showView(allDialItem[nextIndex].getAttribute('data-view'));
}

function scrollDial() {
    event.preventDefault();
    if (dialBusy) {
        return;
    }

    dialBusy = true;
    if (event.deltaY > 0 || event.deltaX > 0) {
        moveDial(1);
    }
    else {
        moveDial(-1);
    }
    setTimeout(() => {
        dialBusy = false;
    }, DIAL_WAIT);
}

function startSwipe() {
    touchStartX = event.touches[0].clientX;
}

function endSwipe() {
    const distance = event.changedTouches[0].clientX - touchStartX;

    if (distance < -SWIPE_DISTANCE) {
        moveDial(1);
    }
    else if (distance > SWIPE_DISTANCE) {
        moveDial(-1);
    }
}

function pressArrow() {
    const typingTag = document.activeElement.tagName;

    if (typingTag === 'INPUT' || typingTag === 'TEXTAREA' || typingTag === 'SELECT') {
        return;
    }
    if (document.querySelector('.showModal') !== null || document.querySelector('.showDetail') !== null) {
        return;
    }

    if (event.key === 'ArrowRight') {
        moveDial(1);
    }
    else if (event.key === 'ArrowLeft') {
        moveDial(-1);
    }
}

function pressEscape() {
    if (event.key !== 'Escape') {
        return;
    }

    if (document.querySelector('.showModal') !== null) {
        closeAllModal();
    }
    else {
        closeDetail();
    }
}

function exportData() {
    const fileData = new Blob([JSON.stringify(appData, null, JSON_SPACE)], { type: 'application/json' });
    const downloadLink = document.createElement('a');

    downloadLink.href = URL.createObjectURL(fileData);
    downloadLink.download = `simpul-${todayText()}.json`;
    downloadLink.click();
    URL.revokeObjectURL(downloadLink.href);
}

function chooseImportFile() {
    document.querySelector('.importInput').click();
}

function importData() {
    const chosenFile = event.currentTarget.files[0];
    const fileReader = new FileReader();

    if (chosenFile === undefined) {
        return;
    }

    fileReader.addEventListener('load', readImportFile);
    fileReader.readAsText(chosenFile);
    event.currentTarget.value = '';
}

function readImportFile() {
    const fileText = event.currentTarget.result.trim();

    if (fileText[0] !== '{' || fileText[fileText.length - 1] !== '}' || fileText.indexOf('"contacts"') === -1 || fileText.indexOf('"tags"') === -1) {
        alert('File tidak bisa dibaca. Pastikan file berasal dari tombol Ekspor di Simpul.');
        return;
    }

    const newData = JSON.parse(fileText);

    if (!Array.isArray(newData.contacts) || !Array.isArray(newData.tags)) {
        alert('File tidak bisa dibaca. Pastikan file berasal dari tombol Ekspor di Simpul.');
        return;
    }
    if (confirm(`Ganti data sekarang dengan ${newData.contacts.length} kontak dari file ini?`)) {
        appData = newData;
        fixData();
        currentTag = '';
        saveData();
        showEverything();
    }
}

startApp();
