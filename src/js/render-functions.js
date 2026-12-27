import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const list = document.querySelector('.gallery');
const loader = document.querySelector('.loader');

const lightbox = new GLightbox({ selector: '.gallery-link', loop: true });

export function createGallery(images) {
  const markup = images
    .map(
      ({
        webformatURL,
        largeImageURL,
        tags,
        likes,
        views,
        comments,
        downloads,
      }) =>
        `<li class="gallery-item">
        <a class="gallery-link" href="${largeImageURL}" data-description="${tags}">
            <img
                class="gallery-image"
                src="${webformatURL}"
                alt="${tags}"

            />
        </a>
          <ul class="info">
            <li><b>Likes</b> ${likes}</li>
            <li><b>Views</b> ${views}</li>
            <li><b>Comments</b> ${comments}</li>
            <li><b>Downloads</b> ${downloads}</li>
          </ul>
      </li>`
    )
    .join('');

  list.insertAdjacentHTML('beforeend', markup);
  lightbox.reload();
}
export function clearGallery() {
  list.innerHTML = '';
}
export function showLoader() {
  loader.classList.remove('hide');
}
export function hideLoader() {
  loader.classList.add('hide');
}
