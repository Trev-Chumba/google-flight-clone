import { BASE_URL } from './Endpoints';

const headers = new Headers();
headers.append('Content-Type', 'application/json');
headers.append('Authorization', '');

export const FetchApi = {
  post: async (url, body) => {
    try {
      const response = await fetch(BASE_URL + url, {
        method: 'POST',
        headers: headers,
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error(BASE_URL + url);
      console.error(error);
      throw error;
    }
  },

  get: async (url) => {
    try {
      const response = await fetch(BASE_URL + url, {
        method: 'GET',
        headers: headers,
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error(BASE_URL + url);
      console.error(error);
      throw error;
    }
  },
};
