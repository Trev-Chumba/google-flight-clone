// FetchApi.js

const RAPID_API_KEY = 'c4da8fee7dmsh03bd2f19e22c3fbp1e2af9jsnce1634af1082';

export const FetchApi = {
  get: async (url, host) => {
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'X-RapidAPI-Key': RAPID_API_KEY,
          'X-RapidAPI-Host': host,
        },
      });

      if (!response.ok) throw new Error('Network response was not ok');

      return await response.json();
    } catch (error) {
      console.error('Fetch GET error:', url);
      console.error(error);
      throw error;
    }
  },

  post: async (url, host, body) => {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-RapidAPI-Key': RAPID_API_KEY,
          'X-RapidAPI-Host': host,
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) throw new Error('Network response was not ok');

      return await response.json();
    } catch (error) {
      console.error('Fetch POST error:', url);
      console.error(error);
      throw error;
    }
  },
};
