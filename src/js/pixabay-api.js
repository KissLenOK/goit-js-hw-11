import axios from 'axios';

const BASE_URL = 'https://pixabay.com/api/';
const API_KEY = '59429633-ca5511b84ce5daeb676767a1e';

export function getImagesByQuery(query) {
  return axios
    .get(BASE_URL, {
      params: {
        key: API_KEY,
        q: query,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
      },
    })
    .then(data => data.data.hits);
}
