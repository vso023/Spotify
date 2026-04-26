const BASE = '/spotify'

const TOKEN = import.meta.env.VITE_SPOTIFY_TOKEN

function getToken() {
  return TOKEN
}

console.log('TOKEN VALOR:', TOKEN)

async function spotifyFetch(endpoint) {
  const token = getToken()
  if (!token) throw new Error('Token de Spotify no configurado. Revisa tu archivo .env')
    console.log('Fetching:', endpoint, '| Token:', token ? token.substring(0, 20) : 'NONE')
  const res = await fetch(`${BASE}${endpoint}`, {
    headers: { Authorization: `Bearer ${token}` },
  })

  if (res.status === 401) throw new Error('Token expirado o inválido. Genera uno nuevo en developer.spotify.com')
  if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`)

  return res.json()
}

// Buscar tracks, artistas y álbumes
export async function searchAll(query, types = 'track', limit = 10, offset = 0) {
  const q = encodeURIComponent(query)
  return spotifyFetch(`/search?q=${q}&type=${types}&limit=${limit}&offset=${offset}`)
}

// Nuevos lanzamientos — usando search en lugar del endpoint deprecado
export async function getNewReleases(limit = 12) {
  return spotifyFetch(`/search?q=tag:new&type=album&limit=${limit}&market=US`)
}

// Detalle de un artista
export async function getArtist(artistId) {
  return spotifyFetch(`/artists/${artistId}`)
}

// Top tracks de un artista
export async function getArtistTopTracks(artistId) {
  return spotifyFetch(`/artists/${artistId}/top-tracks?market=US`)
}

// Álbumes de un artista
export async function getArtistAlbums(artistId, limit = 10) {
  return spotifyFetch(`/artists/${artistId}/albums?limit=${limit}&market=US&include_groups=album,single`)
}

// Recomendaciones
export async function getRecommendations(seedTracks = '', seedArtists = '', limit = 10) {
  const params = new URLSearchParams({ limit, market: 'US' })
  if (seedTracks) params.set('seed_tracks', seedTracks)
  if (seedArtists) params.set('seed_artists', seedArtists)
  return spotifyFetch(`/recommendations?${params}`)
}