function html_logo() {
    return '<div class="logo-container"><img src="logo.png" alt="[Mostra una ghianda]" class="logo-image"><div class="logo-text">Home <br> Cinema</div></div>';
}

function html_testa(page_title) {
    let s = '<html lang="it">'
        + '<head>'
        + '<meta charset="UTF-8">'
        + '<meta name="viewport" content="width=device-width, initial-scale=1.0">'
        + '<link rel="stylesheet" href="master.css">'
        + '<link rel="stylesheet" href="LightTheme.css">'
        + '<link rel="stylesheet" href="DarkTheme.css" media="(prefers-color-scheme: dark)">'
        + '<link rel="icon" type="image/png" sizes="128x128" href="favicon.png">'
        + '<link rel="apple-touch-icon" href="favicon.png">';
    s += '<title>' + escape_html(page_title) + '</title>'
        + '</head>'
        + '<body>'
        + '<header>'
        + '<nav class="navbar">'
        + '<div class="navbar-container">'
        + '<div class="navbar-brand">'
        + '<a href="index.html" class="logo-link">' + html_logo() + '</a>'
        + '</div>'
        + '<div class="navbar-menu">'
        + '<ul class="navbar-nav">'
        + '<li class="nav-item"><a href="home.html" class="nav-link">Catalogo online</a></li>'
        + '<li class="nav-item"><a href="local.html" class="nav-link">Disponibili in locale</a></li>'
        + '</ul>'
        + '</div>'
        + '<div id="fordice"><button type="button" class="dice-button" aria-label="Estrai un titolo fissato a caso" title="Estrai un altro titolo fissato"><span class="dice-face" aria-hidden="true">' + '<i></i>'.repeat(9) + '</span></button></div>'
        + '</div>'
        + '</nav>'
        + '<div class="search-filters-container">'
        + '<div class="search-bar">'
        + '<button type="button" class="btn-filters" aria-label="Apri o chiudi filtri e strumenti" aria-expanded="false" aria-controls="catalog-tools filtri-avanzati-liste filtri-avanzati-tipo filtri-avanzati-generi" onclick="const rows=document.querySelectorAll(\'.filters-row\');const expanded=this.getAttribute(\'aria-expanded\')!==\'true\';this.setAttribute(\'aria-expanded\',String(expanded));rows.forEach(el=>el.classList.toggle(\'hidden\',!expanded));const tools=document.getElementById(\'catalog-tools\');if(window.matchMedia(\'(max-width: 600px)\').matches)tools.classList.toggle(\'is-open\',expanded)">⚙️ Filtri</button>'
        + '<input type="search" class="search-input" placeholder="Cerca film o serie TV...">'
        + '<span class="results-count" id="#risultati" aria-live="polite">0 titoli</span>'
        + '</div>'
        + '<div class="catalog-tools" id="catalog-tools">'
        + '<div class="actor-search-row"><label for="actor-filter" class="sort-label">Filtra per attore</label>'
        + '<div class="actor-search-wrap"><input type="search" id="actor-filter" class="actor-search-input" placeholder="Cerca un attore..." autocomplete="off" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="actor-suggestions">'
        + '<div id="actor-suggestions" class="actor-suggestions" role="listbox" hidden></div></div>'
        + '<span class="actor-search-help">Seleziona una persona: verranno mostrati i titoli in cui recita.</span></div>'
        + '<div class="pin-controls">'
        + '<button type="button" id="select-visible" class="pin-visible-button">Seleziona tutti i titoli visibili</button>'
        + '<button type="button" id="add-selected" class="pin-visible-button">Aggiungi selezionati al dado</button>'
        + '<button type="button" id="remove-selected" class="clear-pinned-button">Togli selezionati dal dado</button>'
        + '<button type="button" id="show-pinned" class="clear-pinned-button">Elenco del dado</button>'
        + '<span id="selection-count" aria-live="polite">0 selezionati</span>'
        + '<span id="pinned-count" class="pinned-count" aria-live="polite">0 titoli fissati</span>'
        + '<button type="button" id="clear-pinned" class="clear-pinned-button" aria-label="Svuota l’elenco dei titoli fissati" disabled>Svuota fissati</button>'
        + '<span id="pin-status" class="pin-status" aria-live="polite"></span>'
        + '</div>'
        + '<div class="filters-row hidden" id="filtri-avanzati-liste"></div>'
        + '<div class="filters-row hidden" id="filtri-avanzati-tipo"></div>'
        + '<div class="filters-row hidden" id="filtri-avanzati-generi"></div>'
        + '<div class="sort-container"><div class="sort-control"><label for="sort-select" class="sort-label">Ordina per</label>'
        + '<select class="sort-select" id="sort-select">'
        + '<option value="">Predefinito</option><option value="Titolo">Titolo · A–Z</option>'
        + '<option value="Durata">Durata · breve prima</option><option value="Anno">Anno · recente prima</option>'
        + '<option value="Voto">Voto · più alto prima</option></select></div>'
        + '</div>'
        + '</div>'
        + '</div>'
        + '</header>'
        + '<div id="dice-spotlight" class="dice-spotlight" hidden role="dialog" aria-modal="true" aria-labelledby="dice-spotlight-title">'
        + '<div class="dice-spotlight-backdrop" data-spotlight-close></div>'
        + '<section class="dice-spotlight-panel" tabindex="-1">'
        + '<button type="button" class="dice-spotlight-close" aria-label="Chiudi il titolo estratto">×</button>'
        + '<div class="dice-spotlight-poster-wrap"><img id="dice-spotlight-poster" class="dice-spotlight-poster" alt=""></div>'
        + '<div class="dice-spotlight-copy"><p class="dice-spotlight-eyebrow">🎲 Il dado ha scelto</p>'
        + '<h2 id="dice-spotlight-title"></h2><p id="dice-spotlight-meta" class="dice-spotlight-meta"></p>'
        + '<p id="dice-spotlight-overview" class="dice-spotlight-overview"></p>'
        + '<button type="button" class="dice-spotlight-again">Estrai un altro titolo</button></div>'
        + '</section></div>'
        + '<div id="pinned-list-dialog" class="pinned-list-dialog" hidden role="dialog" aria-modal="true" aria-labelledby="pinned-list-title">'
        + '<div class="pinned-list-backdrop" data-pinned-close></div><section class="pinned-list-panel" tabindex="-1">'
        + '<header class="pinned-list-header"><div><p class="dice-spotlight-eyebrow">🎲 La tua raccolta</p><h2 id="pinned-list-title">Elenco del dado</h2><p id="pinned-list-count" class="pinned-list-count"></p></div>'
        + '<button type="button" class="pinned-list-close" aria-label="Chiudi elenco">×</button></header>'
        + '<ul id="pinned-list-items" class="pinned-list-items"></ul><p id="pinned-list-empty" class="pinned-list-empty" hidden>Nessun titolo nell’elenco. Seleziona le card e scegli «Aggiungi selezionati al dado».</p>'
        + '</section></div>'
        + '<div id="movie-details-dialog" class="movie-details-dialog" hidden role="dialog" aria-modal="true" aria-labelledby="movie-details-title">'
        + '<div class="movie-details-backdrop" data-details-close></div><section class="movie-details-panel" tabindex="-1">'
        + '<button type="button" class="movie-details-close" aria-label="Chiudi dettagli">×</button>'
        + '<div class="movie-details-loading" id="movie-details-loading" aria-live="polite">Caricamento dettagli…</div>'
        + '<div class="movie-details-content" id="movie-details-content" hidden><div class="movie-details-hero"><img class="movie-details-poster" id="movie-details-poster" alt=""><div class="movie-details-heading"><p class="movie-details-eyebrow" id="movie-details-type"></p><h2 id="movie-details-title"></h2><p class="movie-details-tagline" id="movie-details-tagline"></p><div class="movie-details-facts" id="movie-details-facts"></div></div></div>'
        + '<section class="movie-details-section"><h3>Trama</h3><p id="movie-details-overview"></p></section>'
        + '<section class="movie-details-section"><h3>Cast</h3><ul class="movie-details-cast" id="movie-details-cast"></ul></section>'
        + '<section class="movie-details-section"><h3>Produzione e altri dati</h3><dl class="movie-details-extra" id="movie-details-extra"></dl></section></div>'
        + '</section></div>';
    return s;
}

function escape_html(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, character => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[character]);
}

// I builder conservano le classi e la struttura delle card originali.
function html_movie_preview(source_name, item, play = false, id_prefix = '') {
    return html_media_preview('movie', source_name, item, play, id_prefix);
}

function html_tv_preview(source_name, item, play = false, id_prefix = '') {
    return html_media_preview('tv', source_name, item, play, id_prefix);
}

function html_media_preview(type, source_name, item, play, id_prefix) {
    const is_tv = type === 'tv';
    const title = is_tv ? (item.name || item.original_name) : (item.title || item.original_title);
    const image_title = is_tv ? (item.name || item.original_name) : (item.title || item.original_title);
    const date = is_tv ? item.first_air_date : item.release_date;
    const genres = Array.isArray(item.genre_ids) ? item.genre_ids : [];
    const poster = item.poster_path ? 'https://image.tmdb.org/t/p/' + (is_tv ? 'w300' : 'w342') + item.poster_path : '';
    const video = play ? '<div class="video-container"><video loading="lazy" controls><source src="' + escape_html(play) + '"></video></div>' : '';
    const heading = is_tv ? 'h4' : 'h5';
    const sources = [...new Set((Array.isArray(source_name) ? source_name : [source_name]).filter(Boolean).map(String))];
    const listBadges = sources.map(name => {
        const color = listColor(name);
        const emoji = ({ watchlist: '⏳', favorite: '❤️', rated: '⭐', Locale: '🎞️' })[name] || '🗂️';
        return '<span class="preview-list-badge" style="--list-color:' + color + '" title="Lista: ' + escape_html(name) + '">' + emoji + ' ' + escape_html(name) + '</span>';
    }).join('');
    const rawDuration = Number(item.runtime) || (Array.isArray(item.episode_run_time) ? Number(item.episode_run_time.find(n => Number(n) > 0)) : 0);
    const runtime = rawDuration > 0 ? '<span class="preview-runtime">' + (is_tv ? 'Episodio: ' : '') + format_runtime(rawDuration) + '</span>' : '<span class="preview-runtime" hidden></span>';
    const rating = Number(item.rating);
    const ownRating = Number.isFinite(rating) && item.rating !== '' && item.rating != null
        ? '<span class="preview-user-rating">Il tuo voto: ' + escape_html(rating.toFixed(1)) + '/10</span>' : '';
    return '<div id="' + escape_html(id_prefix + (is_tv ? 'tv' : 'mid') + item.id) + '" class="' + (is_tv ? 'tv' : 'movie') + ' card" data-item-key="' + escape_html((is_tv ? 'tv:' : 'movie:') + item.id) + '" data-lists="' + escape_html(JSON.stringify(sources)) + '" data-genres="' + escape_html(genres.join(' ')) + '">'
        + '<div class="card-actions"><label class="select-card-label"><input type="checkbox" class="select-card" aria-label="Seleziona titolo"><span>Seleziona</span></label></div>'
        + '<button type="button" class="card-info-button" aria-label="Mostra tutti i dettagli di ' + escape_html(title || 'questo titolo') + '" title="Tutti i dettagli">i</button>'
        + '<div class="card-image-wrapper">'
        + '<img' + (poster ? ' src="' + escape_html(poster) + '"' : '') + ' alt="' + escape_html(image_title || '') + '" class="card-image" loading="lazy">'
        + '</div>'
        + '<div class="preview">'
        + '<div class="preview-content">'
        + '<div class="preview-list-badges">' + listBadges + '</div>'
        + '<' + heading + ' class="preview-title">' + escape_html(title || '') + '</' + heading + '>'
        + '<p class="preview-date">' + escape_html(date || '') + '</p>'
        + '<div class="preview-meta">' + runtime + ownRating + '</div>'
        + '<p class="preview-overview">' + escape_html(item.overview || '') + '</p>'
        + video
        + '</div></div></div>';
}

function listColor(name) {
    const palette = ['#176b87', '#8b4d75', '#596b32', '#95542d', '#554b91', '#34745b', '#8a3e4a', '#4b638d'];
    let hash = 0;
    for (const character of String(name)) hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
    return palette[hash % palette.length];
}

function format_runtime(minutes) {
    const value = Math.round(Number(minutes));
    if (!Number.isFinite(value) || value <= 0) return '';
    const hours = Math.floor(value / 60), rest = value % 60;
    return hours ? (rest ? hours + ' h ' + rest + ' min' : hours + ' h') : value + ' min';
}

function html_filtro_lista(nome) {
    return '<button type="button" class="filter filter-list" aria-pressed="false" title="Filtra per ' + escape_html(nome) + '">' + escape_html(nome) + '</button>';
}

function html_filtro_genere(id, nome) {
    return '<button type="button" id="g' + escape_html(id) + '" class="filter filter-genre" aria-pressed="false" title="Filtra per genere ' + escape_html(nome) + '">' + escape_html(nome) + '</button>';
}

function html_filtro_tipo(tipo, nome) {
    return '<button type="button" class="filter filter-media-type" data-value="' + escape_html(tipo) + '" aria-pressed="false" title="Mostra solo ' + escape_html(nome.toLowerCase()) + '">' + escape_html(nome) + '</button>';
}
