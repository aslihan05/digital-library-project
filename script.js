document.addEventListener('DOMContentLoaded', () => {
    // 1. ADIM: KİTAP VERİLERİ (Database Simülasyonu)
    const bookList = [
      { "id": 1, "category": "Roman", "title": "Satranç", "author": "Stefan Zweig", "cover": "./images/satranc-3.webp", "summary": "Zweig'ın intiharından hemen önce tamamladığı son başyapıtıdır. Rastlantı sonucu satranç şampiyonu ile karşılaşan bir hukukçunun zehirli hırsını ve psikolojik çöküşünü anlatır.", "bio": "Stefan Zweig (1881-1942)..." },
      { "id": 2, "category": "Roman", "title": "Dönüşüm", "author": "Franz Kafka", "cover": "./images/donuşum.webp", "summary": "Gregor Samsa'nın bir sabah bunaltıcı düşlerden uyandığında kendini dev bir böceğe dönüşmüş olarak bulmasıyla başlayan, modern insanın yabancılaşmasını anlatan kült eser.", "bio": "Franz Kafka (1883-1924)..." },
      { "id": 3, "category": "Roman", "title": "Suç ve Ceza", "author": "Fyodor Dostoyevski", "cover": "./images/suç.jpg", "summary": "Yoksul öğrenci Raskolnikov'un, 'olağanüstü' insanların yasaların üzerinde olduğu fikriyle işlediği cinayeti ve sonrasındaki vicdan azabını konu alan psikolojik roman.", "bio": "Fyodor Mihayloviç Dostoyevski..." },
      { "id": 4, "category": "Öykü", "title": "İnsan Ne İle Yaşar?", "author": "Lev Tolstoy", "cover": "./images/insan.webp", "summary": "Tanrı tarafından cezalandırılıp dünyaya gönderilen bir meleğin, bir ayakkabıcının yanında yaşarken insanlara dair üç temel gerçeği öğrenmesini anlatan hikayeler bütünü.", "bio": "Lev Tolstoy..." },
      { "id": 5, "category": "Roman", "title": "Yeraltından Notlar", "author": "Fyodor Dostoyevski", "cover": "./images/yeraltından.jpg", "summary": "Yeraltı Adamı'nın, modern dünyaya ve rasyonel akla karşı duyduğu öfkeyi, çelişkileri ve itirafları içeren; varoluşçuluğun temellerini atan eser.", "bio": "Fyodor Mihayloviç Dostoyevski..." },
      { "id": 6, "category": "Öykü", "title": "Altıncı Koğuş", "author": "Anton Çehov", "cover": "./images/koğuş.jpg", "summary": "Bir taşra kasabasındaki akıl hastanesinde geçen, eğitimli bir doktor ile bir hasta arasındaki felsefi tartışmalar üzerinden Rus aydınını eleştiren çarpıcı bir novella.", "bio": "Anton Çehov..." },
      { "id": 7, "category": "Roman", "title": "Genç Werther'in Acıları", "author": "Goethe", "cover": "./images/genç.jpg", "summary": "Nişanlı bir kadına duyduğu imkansız aşk yüzünden derin bir bunalıma sürüklenen genç Werther'in mektuplarından oluşan, yayımlandığı dönemde intihar salgınına yol açan eser.", "bio": "Goethe..." },
      { "id": 8, "category": "Roman", "title": "Bilinmeyen Bir Kadının Mektubu", "author": "Stefan Zweig", "cover": "./images/bilinmeyen.png", "summary": "Ünlü bir romancının, hayatı boyunca kendisini sevmiş ama ismini bile hatırlamadığı bir kadından aldığı sarsıcı mektubu konu alır. Tek taraflı aşkın en hüzünlü anlatısıdır.", "bio": "Stefan Zweig..." },
      { "id": 9, "category": "Tiyatro", "title": "Hamlet", "author": "William Shakespeare", "cover": "./images/Hamlet-5.png", "summary": "Danimarka Prensi Hamlet'in, babasını öldürüp annesiyle evlenen amcasından intikam alma sürecini ve varoluşsal tereddütlerini işleyen ölümsüz tiyatro oyunu.", "bio": "William Shakespeare..." },
      { "id": 10, "category": "Felsefe", "title": "Sokrates'in Savunması", "author": "Platon", "cover": "./images/sokrates.jpg", "summary": "Sokrates'in, Atinalı gençlerin ahlakını bozmak ve dinsizlik suçlamalarıyla yargılandığı mahkemede yaptığı, felsefe tarihinin en ünlü savunma konuşması.", "bio": "Platon..." },
      { "id": 11, "category": "Roman", "title": "Beyaz Diş", "author": "Jack London", "cover": "./images/beyaz.png", "summary": "Vahşi doğada doğan bir kurt kırmasının, hem doğayla hem de acımasız insanlarla mücadelesini ve evcilleşme sürecini anlatan klasik macera romanı.", "bio": "Jack London..." },
      { "id": 12, "category": "Roman", "title": "Vadideki Zambak", "author": "Honoré de Balzac", "cover": "./images/vadideki-zambak-3.webp", "summary": "Genç Felix'in platonik aşkı...", "bio": "Honoré de Balzac..." },
      { "id": 13, "category": "Roman", "title": "Babalar ve Oğullar", "author": "İvan Turgenyev", "cover": "./images/babalar.jpg", "summary": "Nihilist genç Bazarov karakteri üzerinden, 19. yüzyıl Rusya'sında gelenekselci eski nesil ile yenilikçi genç nesil arasındaki çatışmayı anlatır.", "bio": "İvan Turgenyev..." },
      { "id": 14, "category": "Roman", "title": "Martin Eden", "author": "Jack London", "cover": "./images/martin-eden-5.jpg", "summary": "İşçi sınıfından gelen eğitimsiz bir denizcinin, aşık olduğu burjuva kızı uğruna kendini eğitip ünlü bir yazar olma sürecini ve sonrasındaki hayal kırıklığını anlatır.", "bio": "Jack London..." },
      { "id": 15, "category": "Roman", "title": "Muhteşem Gatsby", "author": "F. Scott Fitzgerald", "cover": "./images/gatspy.jpg", "summary": "1920'lerin Caz Çağı'nda geçen, gizemli milyoner Jay Gatsby'nin Daisy Buchanan'a duyduğu takıntılı aşkı ve Amerikan rüyasının çöküşünü anlatır.", "bio": "F. Scott Fitzgerald..." },
      { "id": 16, "category": "Felsefe", "title": "Devlet", "author": "Platon", "cover": "./images/devlet.webp", "summary": "Adalet nedir? İdeal bir toplum nasıl olmalıdır? Platon'un ideal devlet düzenini, eğitimi ve filozof kralları anlattığı en temel felsefi eser.", "bio": "Platon..." },
      { "id": 17, "category": "Felsefe", "title": "Ermiş", "author": "Halil Cibran", "cover": "./images/ermiş.webp", "summary": "Hayatın temel konuları üzerine...", "bio": "Halil Cibran..." },
      { "id": 18, "category": "Felsefe", "title": "Böyle Buyurdu Zerdüşt", "author": "Friedrich Nietzsche", "cover": "./images/zerdüşt.jpg", "summary": "Nietzsche'nin Üstinsan kavramı...", "bio": "Friedrich Nietzsche..." },
      { "id": 19, "category": "Roman", "title": "Gurur ve Önyargı", "author": "Jane Austen", "cover": "./images/gurur.jpg", "summary": "Elizabeth Bennet ile Bay Darcy...", "bio": "Jane Austen..." },
      { "id": 20, "category": "Roman", "title": "Oblomov", "author": "İvan Gonçarov", "cover": "./images/oblomov.jpg", "summary": "Sürekli yataktan çıkmaya üşenen...", "bio": "İvan Gonçarov..." }
    ];
    
    // 2. ADIM: ELEMENT SEÇİMLERİ (Yeni HTML ID'lerine göre güncellendi)
    const bookContainer = document.getElementById('book-container');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // Modal Elementleri
    const modalOverlay = document.getElementById('modal-overlay');
    const closeBtn = document.getElementById('close-modal'); // Yeni ID: close-modal
    const modalTitle = document.getElementById('modal-title');
    const modalAuthor = document.getElementById('modal-author');
    const modalSummary = document.getElementById('modal-summary');
    const modalBio = document.getElementById('modal-bio');
    
    // 3. ADIM: KİTAPLARI LİSTELEME
    function renderBooks(data) {
        bookContainer.innerHTML = '';
    
        data.forEach(book => {
            const card = document.createElement('div');
            card.classList.add('book-card');
    
            // CSS class isimlendirmeleri style.css ile eşleşti (.book-info kullanıldı)
            card.innerHTML = `
                <img src="${book.cover}" alt="${book.title}" class="book-cover">
                <div class="book-info">
                    <h3 class="book-title">${book.title}</h3>
                    <p class="book-author">${book.author}</p>
                    <small style="color: darkolivegreen; font-weight:bold;">${book.category}</small>
                </div>
            `;
    
            // Karta tıklanınca modal aç
            card.addEventListener('click', () => openModal(book));
            bookContainer.appendChild(card);
        });
    }
    
    // 4. ADIM: FİLTRELEME MANTIĞI
    filterButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Aktif sınıfını yönet
            document.querySelector('.filter-btn.active').classList.remove('active');
            e.target.classList.add('active');
    
            // HTML'de data-id yerine data-category kullandık
            const category = e.target.dataset.category;
    
            if (category === 'Tümü') {
                renderBooks(bookList);
            } else {
                const filteredBooks = bookList.filter(book => book.category === category);
                renderBooks(filteredBooks);
            }
        });
    });
    
    // 5. ADIM: MODAL İŞLEMLERİ (Class ekleyip çıkarma mantığı)
    function openModal(book) {
        modalTitle.textContent = book.title;
        modalAuthor.textContent = book.author;
        modalSummary.textContent = book.summary;
        modalBio.textContent = book.bio;
        
        // CSS'teki 'hidden' class'ını kaldırarak görünür yapıyoruz
        modalOverlay.classList.remove('hidden');
    }
    
    function closeModal() {
        // 'hidden' class'ını ekleyerek gizliyoruz
        modalOverlay.classList.add('hidden');
    }
    
    // Olay Dinleyicileri (Event Listeners)
    closeBtn.addEventListener('click', closeModal);
    
    // Overlay'in dışına (karanlık alana) basınca kapat
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });
    
    // ESC tuşuna basınca kapat (Kullanıcı Dostu Özellik)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modalOverlay.classList.contains('hidden')) {
            closeModal();
        }
    });
    
    // Sayfa Yüklendiğinde Başlat
    renderBooks(bookList);
});