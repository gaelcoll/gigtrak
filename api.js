const TICKETMASTER_API_KEY = "AvEk6dlMo7iIFcLXOr4gssky9v528UlM";

const GigtrakAPI = {
  musicBrainzUrl: "https://musicbrainz.org/ws/2",

  async getUserLocation() {
    try {
      const res = await fetch('https://ipapi.co/json/');
      const data = await res.json();
      return { city: data.city || "Barcelona", country: data.country_name || "Spain" };
    } catch {
      return { city: "Barcelona", country: "Spain" };
    }
  },

  async fetchWithRetry(url) {
    const response = await fetch(url, {
      headers: { 
        "User-Agent": "GigtrakApp/3.0.0 ( contact@gigtrak.com )", 
        "Accept": "application/json" 
      }
    });
    if (response.status === 503 || response.status === 429) {
      await new Promise(r => setTimeout(r, 1200));
      return this.fetchWithRetry(url);
    }
    if (!response.ok) throw new Error("Error carregant les dades.");
    return await response.json();
  },

  async searchArtist(name) {
    const url = `${this.musicBrainzUrl}/artist?fmt=json&query=artist:${encodeURIComponent(name)}`;
    const data = await this.fetchWithRetry(url);
    if (!data.artists || data.artists.length === 0) throw new Error("NOT_FOUND");
    return data.artists.sort((a, b) => parseInt(b.score) - parseInt(a.score))[0];
  },

  async getArtistDetails(mbid) {
    return await this.fetchWithRetry(`${this.musicBrainzUrl}/artist/${mbid}?inc=release-groups+url-rels&fmt=json`);
  },

  getAlbumCoverUrl(releaseGroupId) {
    return `https://coverartarchive.org/release-group/${releaseGroupId}/front-250`;
  },

  async getWikiData(relations, currentLang = 'ca') {
    if (!relations) return { image: null, bio: null };
    const wikidataRel = relations.find(r => r.type === 'wikidata');
    let result = { image: null, bio: null };

    if (wikidataRel && wikidataRel.url) {
      const wikidataId = wikidataRel.url.resource.split('/').pop();
      try {
        const res = await fetch(`https://www.wikidata.org/wiki/Special:EntityData/${wikidataId}.json`);
        const data = await res.json();
        const entity = data.entities[wikidataId];

        if (entity && entity.claims && entity.claims.P18) {
          const imageName = entity.claims.P18[0].mainsnak.datavalue.value;
          result.image = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(imageName)}?width=600`;
        }

        let wikiTitle = null;
        let lang = currentLang;

        if (entity && entity.sitelinks) {
          // Ordre de prioritat de la Wikipedia segons l'idioma seleccionat
          const priorityLangs = [currentLang, 'en', 'es', 'fr', 'de', 'it'];
          for (const l of priorityLangs) {
            if (entity.sitelinks[`${l}wiki`]) {
              wikiTitle = entity.sitelinks[`${l}wiki`].title;
              lang = l;
              break;
            }
          }
        }

        if (wikiTitle) {
          const wikiRes = await fetch(`https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wikiTitle)}`);
          const wikiData = await wikiRes.json();
          result.bio = wikiData.extract || null;
        }
      } catch (e) {
        console.warn("WikiData Error:", e);
      }
    }
    return result;
  },

  async getArtistConcerts(artistName) {
    try {
      const url = `https://app.ticketmaster.com/discovery/v2/events.json?keyword=${encodeURIComponent(artistName)}&classificationName=music&apikey=${TICKETMASTER_API_KEY}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error();
      const data = await res.json();
      return { status: "ok", events: data._embedded?.events || [] };
    } catch (e) {
      return { status: "error", events: [] };
    }
  }
};