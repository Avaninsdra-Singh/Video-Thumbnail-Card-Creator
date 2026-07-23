console.log("working");


const titleInput = document.getElementById("title");
const cNameInput = document.getElementById("cName");
const viewsInput = document.getElementById("views");
const uploadDateInput = document.getElementById("uploadDate");
const thumbnailInput = document.getElementById("thumbnail");
const durationInput = document.getElementById("duration");
const submitBtn = document.getElementById("submitbtn");
const imgCont = document.getElementById("imgCont");
const infoCont = document.getElementById("infoCont");
const spanHeader = document.getElementById("spanHeader");
const spanSub = document.getElementById("spanSub");
const inputsec = document.getElementById("inputsec");
const cont = document.getElementsByClassName("container")[0];
const durationCont = document.getElementById("durationCont"); 


const previewImg = imgCont ? imgCont.querySelector("img") : null;
let _lastObjectUrl = null;

function formatNumber(n) {
// Live preview when user selects a file
if (thumbnailInput && previewImg) {
    thumbnailInput.addEventListener('change', (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        if (_lastObjectUrl) {
            try { URL.revokeObjectURL(_lastObjectUrl); } catch (e) {}
            _lastObjectUrl = null;
        }
        const url = URL.createObjectURL(f);
        previewImg.src = url;
        _lastObjectUrl = url;
        previewImg.onload = () => {
            try { URL.revokeObjectURL(url); } catch (e) {}
            if (_lastObjectUrl === url) _lastObjectUrl = null;
        };
    });
}
    return new Intl.NumberFormat("en", {
        notation: "compact",
        compactDisplay: "short"
    }).format(n);
}

function monthsAgoFromDate(dateString) {
    if (!dateString) return 0;
    const then = new Date(dateString);
    const now = new Date();
    let months = (now.getFullYear() - then.getFullYear()) * 12 + (now.getMonth() - then.getMonth());
    if (months < 0) months = 0;
    return months;
}

function MakeIt() {
    // Read current values from inputs
    const titleVal = titleInput ? titleInput.value.trim() : "";
    const cNameVal = cNameInput ? cNameInput.value.trim() : "";
    const viewsRaw = viewsInput ? parseInt(viewsInput.value, 10) || 0 : 0;
    const uploadDateVal = uploadDateInput ? uploadDateInput.value : "";
    const durationVal = durationInput ? durationInput.value.trim() : "";

    const viewsFormatted = formatNumber(viewsRaw);
    const months = monthsAgoFromDate(uploadDateVal);

    // Set image preview
    if (previewImg) {
        // revoke any previous object URL we created
        if (_lastObjectUrl) {
            try { URL.revokeObjectURL(_lastObjectUrl); } catch (e) {}
            _lastObjectUrl = null;
        }

        if (thumbnailInput && thumbnailInput.files && thumbnailInput.files[0]) {
            const objectUrl = URL.createObjectURL(thumbnailInput.files[0]);
            previewImg.src = objectUrl;
            previewImg.onload = () => {
                try { URL.revokeObjectURL(objectUrl); } catch (e) {}
                if (_lastObjectUrl === objectUrl) _lastObjectUrl = null;
            };
            _lastObjectUrl = objectUrl;
        } else if (thumbnailInput && thumbnailInput.value) {
            previewImg.src = thumbnailInput.value;
        }
    }

    // Update text content safely (avoid misspelled DOM methods)
    if (spanHeader) spanHeader.textContent = titleVal || "(no title)";
    if (spanSub) spanSub.textContent = `${cNameVal} • ${viewsFormatted} views • ${months} months ago`;

    // Format and show/hide duration
    function formatDuration(input) {
        if (!input) return "";
        const s = input.trim();
        if (/^[0-9]+$/.test(s)) {
            let sec = parseInt(s, 10);
            const hh = Math.floor(sec / 3600);
            sec = sec % 3600;
            const mm = Math.floor(sec / 60);
            const ss = sec % 60;
            if (hh > 0) return `${hh}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
            return `${mm}:${String(ss).padStart(2, '0')}`;
        }
        if (/^\d+:\d{1,2}(:\d{1,2})?$/.test(s)) {
            const parts = s.split(':').map(p => p.padStart(2, '0'));
            return parts.join(':');
        }
        return s;
    }

    const formattedDuration = formatDuration(durationVal);
    if (durationCont) {
        if (formattedDuration) {
            durationCont.textContent = formattedDuration;
            durationCont.style.display = 'block';
        } else {
            durationCont.textContent = '';
            durationCont.style.display = 'none';
        }
    }

    // Build card data to append to list
    const cardData = {
        title: titleVal,
        cName: cNameVal,
        viewsRaw,
        viewsFormatted,
        months,
        duration: formattedDuration || durationVal
    };

    // Helper to create and append a card element
    function appendCardWithSrc(src) {
        let cardsList = document.getElementById('cardsList');
        if (!cardsList) {
            cardsList = document.createElement('div');
            cardsList.id = 'cardsList';
            cardsList.style.margin = '20px';
            document.body.appendChild(cardsList);
        }

        const card = document.createElement('div');
        card.className = 'card';
        card.style.display = 'flex';
        card.style.gap = '12px';
        card.style.padding = '8px';
        card.style.background = '#111';
        card.style.color = 'white';
        card.style.margin = '10px 0';
        card.style.alignItems = 'center';

        const imgWrap = document.createElement('div');
        imgWrap.style.width = '120px';
        imgWrap.style.flex = '0 0 120px';
        imgWrap.style.position = 'relative';

        const imgEl = document.createElement('img');
        imgEl.src = src || '';
        imgEl.style.width = '100%';
        imgEl.style.height = 'auto';
        imgWrap.appendChild(imgEl);

        if (cardData.duration) {
            const dur = document.createElement('div');
            dur.textContent = cardData.duration;
            dur.style.position = 'absolute';
            dur.style.bottom = '6px';
            dur.style.right = '6px';
            dur.style.background = 'rgba(0,0,0,0.6)';
            dur.style.padding = '2px 6px';
            dur.style.borderRadius = '4px';
            dur.style.color = 'white';
            imgWrap.appendChild(dur);
        }

        const info = document.createElement('div');
        info.style.flex = '1';

        const h = document.createElement('div');
        h.textContent = cardData.title || '(no title)';
        h.style.fontWeight = '600';
        h.style.fontSize = '14px';
        h.style.marginBottom = '6px';

        const sub = document.createElement('div');
        sub.textContent = `${cardData.cName} • ${cardData.viewsFormatted} views • ${cardData.months} months ago`;
        sub.style.color = '#aaa';
        sub.style.fontSize = '13px';

        info.appendChild(h);
        info.appendChild(sub);

        card.appendChild(imgWrap);
        card.appendChild(info);
        cardsList.appendChild(card);
    }

    // If a file is selected, read it as data URL then append; otherwise use input value or preview image
    if (thumbnailInput && thumbnailInput.files && thumbnailInput.files[0]) {
        const file = thumbnailInput.files[0];
        const reader = new FileReader();
        reader.onload = function (ev) {
            appendCardWithSrc(ev.target.result);
        };
        reader.readAsDataURL(file);
    } else if (thumbnailInput && thumbnailInput.value) {
        appendCardWithSrc(thumbnailInput.value);
    } else if (previewImg && previewImg.src) {
        appendCardWithSrc(previewImg.src);
    } else {
        appendCardWithSrc('');
    }
}

// Attach handler (keeps HTML inline onclick optional)
if (submitBtn) submitBtn.addEventListener("click", MakeIt);




// // createCard("Introduction to Backend | Sigma Web Dev video #2", "CodeWithHarry", 560000, 7, "31:22", "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLACwWOixJVrKLFindK92kYMgTcQbw")