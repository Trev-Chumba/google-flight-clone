// Endpoints.js

export const Endpoints = {
  getNearbyAirports: (lat, lng, locale = 'en-US') => ({
    url: `https://sky-scrapper.p.rapidapi.com/api/v1/flights/getNearByAirports?lat=${lat}&lng=${lng}&locale=${locale}`,
    host: 'sky-scrapper.p.rapidapi.com',
  }),

  searchAirports: (query, locale = 'en-US') => ({
    url: `https://sky-scrapper.p.rapidapi.com/api/v1/flights/searchAirport?query=${query}&locale=${locale}`,
    host: 'sky-scrapper.p.rapidapi.com',
  }),

  searchFlights: (
    fromId,
    toId,
    departDate,
    returnDate,
    adults = 1,
    cabinClass = 'economy'
  ) => ({
    url: `https://sky-scrapper.p.rapidapi.com/api/v2/flights/searchFlights?originSkyId=${fromId}&destinationSkyId=${toId}&date=${departDate}&returnDate=${returnDate}&adults=${adults}&cabinClass=${cabinClass}&currency=USD&locale=en-US`,
    host: 'sky-scrapper.p.rapidapi.com',
  }),
};
